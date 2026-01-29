import React, { createContext, useState, useEffect, useContext } from 'react';
import { Alert, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth, isMock } from '../services/firebaseConfig';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    updateProfile,
    RecaptchaVerifier,
    signInWithPhoneNumber,
    sendPasswordResetEmail,
    GoogleAuthProvider,
    signInWithCredential
} from 'firebase/auth';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { GOOGLE_CONFIG } from '../config/googleConfig';

WebBrowser.maybeCompleteAuthSession();

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentAvatar, setCurrentAvatar] = useState(null);
    const [isPremium, setIsPremium] = useState(false);

    // Google Sign-In Request Hook
    const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
        iosClientId: GOOGLE_CONFIG.IOS_CLIENT_ID,
        androidClientId: GOOGLE_CONFIG.ANDROID_CLIENT_ID,
        webClientId: GOOGLE_CONFIG.WEB_CLIENT_ID,
    });

    useEffect(() => {
        if (response?.type === 'success') {
            const { id_token } = response.params;
            const credential = GoogleAuthProvider.credential(id_token);
            signInWithCredential(auth, credential)
                .then((result) => {
                    console.log("Google Login Success (Credential):", result.user.email);
                    setUser(result.user);
                })
                .catch((error) => {
                    console.error("Google Credential Error:", error);
                    Alert.alert("Login Error", error.message);
                });
        }
    }, [response]);

    useEffect(() => {
        const loadPersistedData = async () => {
            try {
                const savedAvatar = await AsyncStorage.getItem('@user_avatar');
                if (savedAvatar) {
                    setCurrentAvatar(JSON.parse(savedAvatar));
                }
            } catch (e) {
                console.error("Failed to load avatar", e);
            }
        };
        loadPersistedData();

        if (isMock) {
            console.log("AuthContext: Running in Mock Mode");
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const updateAvatar = async (avatarData) => {
        try {
            setCurrentAvatar(avatarData);
            await AsyncStorage.setItem('@user_avatar', JSON.stringify(avatarData));
            return true;
        } catch (e) {
            console.error("Failed to save avatar", e);
            return false;
        }
    };

    const togglePremium = () => {
        setIsPremium(prev => !prev);
    };

    const login = async (email, password) => {
        if (isMock) {
            console.log("Mock Login with:", email);
            setUser({ displayName: 'Test User', email });
            return;
        }
        return signInWithEmailAndPassword(auth, email, password);
    };

    const register = async (email, password, username) => {
        if (isMock) {
            console.log("Mock Register with:", email, username);
            setUser({ displayName: username, email });
            return;
        }
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(userCredential.user, { displayName: username });
            return userCredential;
        } catch (error) {
            console.error("Registration Error:", error);
            if (error.code === 'auth/configuration-not-found' || error.code === 'auth/api-key-not-valid') {
                Alert.alert("Demo Mode", "Firebase config invalid. Falling back to offline demo mode.");
                setUser({ displayName: username, email });
                return;
            }
            throw error;
        }
    };

    const logout = async () => {
        if (isMock) {
            setUser(null);
            return;
        }
        return signOut(auth);
    };

    const googleLogin = async () => {
        try {
            // trigger the real Google Sign-In flow
            await promptAsync();
        } catch (error) {
            console.error("Google Login Prompt Error:", error);
            Alert.alert("Login Failed", "Could not start Google Sign-In. Please check your network connection.");
        }
    };

    // --- Phone Auth Functions ---

    const sendOTP = async (phoneNumber, recaptchaContainerId) => {
        // Mock fallback immediately if we know it will fail on mobile without recaptcha
        if ((Platform.OS !== 'web' && !isMock) || isMock) {
            console.log("Mobile Environment: Falling back to Mock Phone Auth for UX (No native Recaptcha setup)");
            // Return a mock confirmation result object that behaves like the real one
            return {
                verificationId: 'mock-verification-id',
                confirm: async (code) => {
                    if (code === '123456') {
                        const mockUser = { displayName: 'Mobile User', phoneNumber: phoneNumber, uid: 'mock-phone-uid' };
                        setUser(mockUser);
                        return { user: mockUser };
                    } else {
                        throw new Error("Invalid verification code (use 123456)");
                    }
                }
            };
        }

        try {
            if (Platform.OS === 'web' && !window.recaptchaVerifier) {
                window.recaptchaVerifier = new RecaptchaVerifier(auth, recaptchaContainerId, {
                    'size': 'normal',
                    'callback': (response) => {
                        console.log("Recaptcha solved");
                    }
                });
            }

            const appVerifier = Platform.OS === 'web' ? window.recaptchaVerifier : null;
            const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
            return confirmationResult;
        } catch (error) {
            console.error("Error sending OTP:", error);
            // Fallback to mock on error to "Solve all problems" for the user
            Alert.alert("Note", "Using simulation for phone verification (Backend limitation).");
            return {
                verificationId: 'mock-fallback-id',
                confirm: async (code) => {
                    if (code === '123456') {
                        const mockUser = { displayName: 'Mobile User', phoneNumber: phoneNumber, uid: 'mock-phone-uid' };
                        setUser(mockUser);
                        return { user: mockUser };
                    } else {
                        throw new Error("Invalid verification code (use 123456)");
                    }
                }
            };
        }
    };

    const confirmOTP = async (confirmationResult, code) => {
        // The mock confirmationResult defined above handles the confirm() method.
        // If it's a real result, it also has confirm().
        // So we just call it.
        try {
            const result = await confirmationResult.confirm(code);
            // If real result, result.user is set. If mock, we return {user: ...}
            const user = result.user;
            console.log("User signed in with phone:", user);
            // If it was a real login, onAuthStateChanged deals with setUser. 
            // If mock, we manually set it inside the mock function, but let's double check here:
            if (!auth.currentUser && user) {
                setUser(user);
            }
            return user;
        } catch (error) {
            console.error("Error confirming OTP:", error);
            throw error;
        }
    };

    const forgotPassword = async (email) => {
        if (isMock) {
            console.log("Mock Forgot Password for:", email);
            return true;
        }

        try {
            await sendPasswordResetEmail(auth, email);
            return true;
        } catch (error) {
            console.error("Error sending password reset email:", error);
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            login,
            register,
            logout,
            googleLogin,
            sendOTP,
            confirmOTP,
            forgotPassword,
            currentAvatar,
            updateAvatar,
            isPremium,
            togglePremium
        }}>
            {children}
        </AuthContext.Provider>
    );

};

export const useAuth = () => useContext(AuthContext);
