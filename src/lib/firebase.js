import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Default export variables
let app, auth, db, storage;

// Mock mode flag for when API config is absolutely missing. Prevents full crashing during local UI dev
const isConfigMissing = !firebaseConfig.apiKey || firebaseConfig.apiKey === "";

if (isConfigMissing) {
    console.warn("⚠️ Firebase Configuration is missing. Running in UI-Only Mock Mode.");
    // Mock objects to prevent undefined errors when importing
    app = {};
    auth = { currentUser: null, onAuthStateChanged: (cb) => { cb(null); return () => { }; } };
    db = {};
    storage = {};
} else {
    app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);
}

export { app, auth, db, storage, isConfigMissing };
