// Google OAuth Configuration
// This file contains the OAuth client IDs for Google Sign-In

export const GOOGLE_CONFIG = {
    // Web Client ID from Google Cloud Console
    WEB_CLIENT_ID: '96492294576-s3qlkolm8bssnrrn706839u1c9f66j9h.apps.googleusercontent.com',

    // iOS Client ID (if you have one)
    IOS_CLIENT_ID: '', // Add your iOS client ID here

    // Android Client ID (if you have one)
    ANDROID_CLIENT_ID: '', // Add your Android client ID here

    // Expo Client ID (for Expo Go)
    EXPO_CLIENT_ID: '', // Add your Expo client ID here
};

// Helper function to get the appropriate client ID based on platform
export const getGoogleClientId = () => {
    if (typeof window !== 'undefined') {
        // Web platform
        return GOOGLE_CONFIG.WEB_CLIENT_ID;
    }
    // For native platforms, you would check Platform.OS
    // and return the appropriate client ID
    return GOOGLE_CONFIG.WEB_CLIENT_ID;
};
