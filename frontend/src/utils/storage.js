import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
    COMPLETED_SESSIONS: '@meditation_completed_sessions',
    USER_STATS: '@meditation_user_stats',
};

/**
 * Session completion data structure:
 * {
 *   sessionId: string,
 *   sessionTitle: string,
 *   completedAt: ISO timestamp,
 *   durationMinutes: number
 * }
 */

// Get all completed sessions
export const getCompletedSessions = async () => {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEYS.COMPLETED_SESSIONS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error reading completed sessions:', error);
        return [];
    }
};

// Add a completed session
export const addCompletedSession = async (sessionData) => {
    try {
        const sessions = await getCompletedSessions();
        const newSession = {
            ...sessionData,
            completedAt: new Date().toISOString(),
        };

        sessions.push(newSession);
        await AsyncStorage.setItem(STORAGE_KEYS.COMPLETED_SESSIONS, JSON.stringify(sessions));

        // Also update user stats
        await updateUserStats();

        return newSession;
    } catch (error) {
        console.error('Error adding completed session:', error);
        throw error;
    }
};

// Get user stats (total sessions, etc.)
export const getUserStats = async () => {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_STATS);
        return data ? JSON.parse(data) : { totalSessions: 0, lastUpdated: null };
    } catch (error) {
        console.error('Error reading user stats:', error);
        return { totalSessions: 0, lastUpdated: null };
    }
};

// Update user stats
export const updateUserStats = async () => {
    try {
        const sessions = await getCompletedSessions();
        const stats = {
            totalSessions: sessions.length,
            lastUpdated: new Date().toISOString(),
        };

        await AsyncStorage.setItem(STORAGE_KEYS.USER_STATS, JSON.stringify(stats));
        return stats;
    } catch (error) {
        console.error('Error updating user stats:', error);
        throw error;
    }
};

// Get sessions completed in last N days
export const getSessionsInLastDays = async (days) => {
    try {
        const sessions = await getCompletedSessions();
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);

        return sessions.filter(session => {
            const sessionDate = new Date(session.completedAt);
            return sessionDate >= cutoffDate;
        });
    } catch (error) {
        console.error('Error filtering sessions:', error);
        return [];
    }
};

// Clear all data (for testing or reset)
export const clearAllData = async () => {
    try {
        await AsyncStorage.multiRemove([
            STORAGE_KEYS.COMPLETED_SESSIONS,
            STORAGE_KEYS.USER_STATS,
        ]);
    } catch (error) {
        console.error('Error clearing data:', error);
        throw error;
    }
};

/**
 * API Integration Placeholder
 * Replace these functions with actual API calls when backend is ready
 */

// Sync completed session to API
export const syncSessionToAPI = async (sessionData) => {
    try {
        // TODO: Replace with actual API call
        // const response = await api.post('/sessions/complete', sessionData);
        // return response.data;

        console.log('API sync placeholder - session:', sessionData);
        return { success: true, synced: false }; // Mock response
    } catch (error) {
        console.error('Error syncing to API:', error);
        // Don't throw - we still want local storage to work
        return { success: false, error: error.message };
    }
};

// Fetch user stats from API
export const fetchUserStatsFromAPI = async (userId) => {
    try {
        // TODO: Replace with actual API call
        // const response = await api.get(`/users/${userId}/stats`);
        // return response.data;

        console.log('API fetch placeholder - userId:', userId);
        return null; // Return null to fall back to local storage
    } catch (error) {
        console.error('Error fetching from API:', error);
        return null;
    }
};
