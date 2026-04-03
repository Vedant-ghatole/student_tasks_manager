"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const AuthContext = createContext({
    user: null,
    loading: true,
    loginWithEmail: async () => { },
    registerWithEmail: async () => { },
    loginWithGoogle: async () => { },
    logout: async () => { },
    login: () => { }
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fallback or initialization
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            console.warn("🔐 AuthProvider: Running in Mock Mode using localStorage. Configure Supabase for production.");
            const storedUser = localStorage.getItem("taskspro_user");
            if (storedUser) {
                try { setUser(JSON.parse(storedUser)); } catch (e) { localStorage.removeItem("taskspro_user"); }
            }
            setLoading(false);
            return;
        }

        const handleSession = async (authUser) => {
            if (authUser) {
                try {
                    // STEP 8: Get User Role After Login from profiles table
                    const { data: profile, error } = await supabase
                        .from('profiles')
                        .select('role')
                        .eq('id', authUser.id)
                        .single();

                    const role = profile?.role || authUser.user_metadata?.role || "student";
                    const name = authUser.user_metadata?.name || authUser.email.split('@')[0];

                    setUser({
                        uid: authUser.id,
                        email: authUser.email,
                        name: name,
                        role: role
                    });
                } catch (error) {
                    console.error("Error fetching profile data:", error);
                    setUser({
                        uid: authUser.id,
                        email: authUser.email,
                        name: authUser.user_metadata?.name || authUser.email.split('@')[0],
                        role: authUser.user_metadata?.role || "student"
                    });
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        };

        // Supabase Auth listener
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            handleSession(session?.user);
        });

        // Fetch initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            handleSession(session?.user);
        });

        return () => subscription?.unsubscribe();
    }, []);

    // ─── AUTH METHODS ───

    const loginWithEmail = async (email, password) => {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            // Mock login
            const userData = { uid: "mock_uid", email, name: email.split('@')[0], role: "student" };
            setUser(userData);
            localStorage.setItem("taskspro_user", JSON.stringify(userData));
            return userData;
        }
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        return data.user;
    };

    const registerWithEmail = async (email, password, name, role) => {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            // Mock register
            const userData = { uid: "mock_uid_" + Date.now(), email, name, role };
            setUser(userData);
            localStorage.setItem("taskspro_user", JSON.stringify(userData));
            return userData;
        }
        
        // Supabase sign up with metadata
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    name,
                    role
                }
            }
        });
        if (error) throw error;
        return data.user;
    };

    const loginWithGoogle = async (role = "student") => {
         if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            const userData = { uid: "mock_google_uid", email: "demo.user@gmail.com", name: "Demo User", role };
            setUser(userData);
            localStorage.setItem("taskspro_user", JSON.stringify(userData));
            return userData;
        }
        
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                queryParams: {
                    access_type: 'offline',
                    prompt: 'consent',
                },
            },
        });
        if (error) throw error;
        return data;
    };

    const logout = async () => {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            setUser(null);
            localStorage.removeItem("taskspro_user");
            return;
        }
        await supabase.auth.signOut();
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
