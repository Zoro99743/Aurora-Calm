import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserContext = createContext();

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

const USER_STORAGE_KEY = '@aurora_calm_user_premium';

export const UserProvider = ({ children }) => {
    const [isPremium, setIsPremium] = useState(false);
    const [subscriptionExpiry, setSubscriptionExpiry] = useState(null);
    const [subscriptionType, setSubscriptionType] = useState(null); // 'monthly', 'yearly', 'lifetime'
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadUserData();
    }, []);

    const loadUserData = async () => {
        try {
            const stored = await AsyncStorage.getItem(USER_STORAGE_KEY);
            if (stored) {
                const data = JSON.parse(stored);
                setIsPremium(data.isPremium || false);
                setSubscriptionExpiry(data.subscriptionExpiry || null);
                setSubscriptionType(data.subscriptionType || null);

                // Check if subscription has expired
                if (data.subscriptionExpiry && data.subscriptionType !== 'lifetime') {
                    const expiryDate = new Date(data.subscriptionExpiry);
                    if (expiryDate < new Date()) {
                        // Subscription expired
                        setIsPremium(false);
                        setSubscriptionExpiry(null);
                        setSubscriptionType(null);
                        await saveUserData(false, null, null);
                    }
                }
            }
        } catch (error) {
            console.error('Error loading user data:', error);
        } finally {
            setLoading(false);
        }
    };

    const saveUserData = async (premium, expiry, type) => {
        try {
            const data = {
                isPremium: premium,
                subscriptionExpiry: expiry,
                subscriptionType: type,
            };
            await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data));
        } catch (error) {
            console.error('Error saving user data:', error);
        }
    };

    const activatePremium = async (type = 'monthly') => {
        let expiry = null;

        if (type === 'monthly') {
            expiry = new Date();
            expiry.setMonth(expiry.getMonth() + 1);
        } else if (type === 'yearly') {
            expiry = new Date();
            expiry.setFullYear(expiry.getFullYear() + 1);
        } else if (type === 'lifetime') {
            expiry = null; // No expiry for lifetime
        }

        setIsPremium(true);
        setSubscriptionExpiry(expiry);
        setSubscriptionType(type);
        await saveUserData(true, expiry, type);
    };

    const deactivatePremium = async () => {
        setIsPremium(false);
        setSubscriptionExpiry(null);
        setSubscriptionType(null);
        await saveUserData(false, null, null);
    };

    const togglePremium = async () => {
        if (isPremium) {
            await deactivatePremium();
        } else {
            await activatePremium('lifetime'); // For testing, give lifetime
        }
    };

    const getDaysRemaining = () => {
        if (!subscriptionExpiry || subscriptionType === 'lifetime') {
            return null;
        }
        const now = new Date();
        const expiry = new Date(subscriptionExpiry);
        const diff = expiry - now;
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    };

    const value = {
        isPremium,
        subscriptionExpiry,
        subscriptionType,
        loading,
        activatePremium,
        deactivatePremium,
        togglePremium,
        getDaysRemaining,
    };

    return (
        <UserContext.Provider value={value}>{children}</UserContext.Provider>
    );
};
