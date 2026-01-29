import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics, isSupported } from 'firebase/analytics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Real Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyD7JFaeYqv1z70_CkVMTv0Gq5U7D3Uuchk",
    authDomain: "aurora-calm.firebaseapp.com",
    projectId: "aurora-calm",
    storageBucket: "aurora-calm.firebasestorage.app",
    messagingSenderId: "96492294576",
    appId: "1:96492294576:web:6cfadecf86c694c26d8675",
    measurementId: "G-54F86H287E"
};

let app;
let auth;
let db;
let storage;
let analytics;
let isMock = false; // Set to true to force Mock Mode if Firebase fails


try {
    app = initializeApp(firebaseConfig);

    // Conditional persistence based on Platform
    let persistence;
    if (Platform.OS === 'web') {
        // On web, we don't pass persistence to initializeAuth usually, or we use browserLocalPersistence
        // However, initializeAuth works best with explicit persistence if we want to avoid issues.
        // We'll try standard getAuth() for web which handles it automatically, OR use specific logic.
        // auth = getAuth(app); // Simplest for web

        // OR using initializeAuth with browserLocalPersistence (need to import it)
        // For now, let's try the simplest robust approach for Expo Web:
        auth = getAuth(app);
    } else {
        auth = initializeAuth(app, {
            persistence: getReactNativePersistence(AsyncStorage)
        });
    }

    db = getFirestore(app);
    storage = getStorage(app);

    // Initialize Analytics if supported (primarily for web)
    isSupported().then(supported => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });

    console.log("Firebase Initialized Successfully");
} catch (error) {
    console.error("Firebase Initialization Error:", error);
    // Alert the user if possible or just log
    // Fallback to mock if something goes wrong
    auth = { currentUser: null };
    db = {};
    storage = {};
    isMock = true; // Still set mock as fallback, but hopefully we avoid this now
}

export { auth, db, storage, analytics, isMock };
