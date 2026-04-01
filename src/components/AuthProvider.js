"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { auth, db, isConfigMissing } from "@/lib/firebase";
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

const AuthContext = createContext({
    user: null,
    loading: true,
    loginWithEmail: async () => { },
    registerWithEmail: async () => { },
    loginWithGoogle: async () => { },
    logout: async () => { }
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isConfigMissing) {
            // Mock Mode Fallback (when Firebase isn't configured in .env.local yet)
            console.warn("🔐 AuthProvider: Running in Mock Mode using localStorage. Configure Firebase for production.");
            const storedUser = localStorage.getItem("taskspro_user");
            if (storedUser) {
                try { setUser(JSON.parse(storedUser)); } catch (e) { localStorage.removeItem("taskspro_user"); }
            }
            setLoading(false);
            return;
        }

        // Firebase Auth listener
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    // Fetch user role and name from Firestore
                    const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
                    if (userDoc.exists()) {
                        const userData = userDoc.data();
                        setUser({
                            uid: firebaseUser.uid,
                            email: firebaseUser.email,
                            name: userData.name || firebaseUser.displayName,
                            role: userData.role || "student"
                        });
                    } else {
                        // Edge case: user exists in Auth but not Firestore (e.g., initial Google Auth)
                        setUser({
                            uid: firebaseUser.uid,
                            email: firebaseUser.email,
                            name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
                            role: "student" // Default role
                        });
                    }
                } catch (error) {
                    console.error("Error fetching user data from Firestore", error);
                    // Fallback to basic auth info
                    setUser({ uid: firebaseUser.uid, email: firebaseUser.email, role: "student" });
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // ─── AUTH METHODS ───

    const loginWithEmail = async (email, password) => {
        if (isConfigMissing) {
            // Mock login
            const userData = { uid: "mock_uid", email, name: email.split('@')[0], role: "student" };
            setUser(userData);
            localStorage.setItem("taskspro_user", JSON.stringify(userData));
            return userData;
        }
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    };

    const registerWithEmail = async (email, password, name, role) => {
        if (isConfigMissing) {
            // Mock register
            const userData = { uid: "mock_uid_" + Date.now(), email, name, role };
            setUser(userData);
            localStorage.setItem("taskspro_user", JSON.stringify(userData));
            return userData;
        }
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        // Create user document in Firestore
        await setDoc(doc(db, "users", userCredential.user.uid), {
            name,
            email,
            role,
            createdAt: serverTimestamp()
        });
        return userCredential.user;
    };

    const loginWithGoogle = async (role = "student") => {
        if (isConfigMissing) {
            // Mock Google Login
            const userData = { uid: "mock_google_uid", email: "demo.user@gmail.com", name: "Demo User", role };
            setUser(userData);
            localStorage.setItem("taskspro_user", JSON.stringify(userData));
            return userData;
        }
        const provider = new GoogleAuthProvider();
        const userCredential = await signInWithPopup(auth, provider);

        // Check if user exists in Firestore
        const userDocRef = doc(db, "users", userCredential.user.uid);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists()) {
            // Create new user doc for Google sign-ins
            await setDoc(userDocRef, {
                name: userCredential.user.displayName,
                email: userCredential.user.email,
                role: role, // Default to student unless specified
                createdAt: serverTimestamp()
            });
        }
        return userCredential.user;
    };

    const logout = async () => {
        if (isConfigMissing) {
            setUser(null);
            localStorage.removeItem("taskspro_user");
            return;
        }
        await signOut(auth);
    };

    // Keep backwards compatibility for old `login(userData)` calls during refactoring
    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("taskspro_user", JSON.stringify(userData));
    };

    return (
        <AuthContext.Provider value={{ user, loading, loginWithEmail, registerWithEmail, loginWithGoogle, logout, login }}>
            {children}
        </AuthContext.Provider>
    );
};
