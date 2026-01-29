import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SleepContext = createContext();

export const useSleep = () => {
    const context = useContext(SleepContext);
    if (!context) {
        throw new Error('useSleep must be used within a SleepProvider');
    }
    return context;
};

const SLEEP_STORAGE_KEY = '@aurora_calm_sleep';

export const SleepProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);
    const [sleepHistory, setSleepHistory] = useState([]);
    const [bedtimeMode, setBedtimeMode] = useState(false);
    const [loading, setLoading] = useState(true);

    // Sleep stories library
    const sleepStories = [
        {
            id: 'forest_walk',
            title: 'Forest Walk at Twilight',
            description: 'A peaceful journey through an enchanted forest',
            duration: 20,
            narrator: 'Sarah',
            category: 'nature',
            thumbnail: '🌲',
            isPremium: false,
        },
        {
            id: 'ocean_waves',
            title: 'Ocean Waves',
            description: 'Drift away with the sound of gentle ocean waves',
            duration: 30,
            narrator: 'Michael',
            category: 'nature',
            thumbnail: '🌊',
            isPremium: false,
        },
        {
            id: 'starry_night',
            title: 'Under the Starry Sky',
            description: 'A cosmic journey through the night sky',
            duration: 25,
            narrator: 'Emma',
            category: 'space',
            thumbnail: '✨',
            isPremium: true,
        },
        {
            id: 'mountain_retreat',
            title: 'Mountain Retreat',
            description: 'Find peace in a serene mountain cabin',
            duration: 35,
            narrator: 'David',
            category: 'nature',
            thumbnail: '⛰️',
            isPremium: false,
        },
        {
            id: 'rain_meditation',
            title: 'Gentle Rain',
            description: 'Let the soft rain lull you to sleep',
            duration: 40,
            narrator: 'Sophia',
            category: 'weather',
            thumbnail: '🌧️',
            isPremium: false,
        },
        {
            id: 'ancient_library',
            title: 'The Ancient Library',
            description: 'Explore a mystical library filled with stories',
            duration: 30,
            narrator: 'James',
            category: 'fantasy',
            thumbnail: '📚',
            isPremium: true,
        },
        {
            id: 'garden_dreams',
            title: 'Secret Garden',
            description: 'Wander through a magical garden at dusk',
            duration: 25,
            narrator: 'Lily',
            category: 'nature',
            thumbnail: '🌺',
            isPremium: false,
        },
        {
            id: 'northern_lights',
            title: 'Northern Lights',
            description: 'Witness the aurora borealis in peaceful solitude',
            duration: 28,
            narrator: 'Oliver',
            category: 'space',
            thumbnail: '🌌',
            isPremium: true,
        },
    ];

    // Ambient sounds for sleep
    const ambientSounds = [
        { id: 'rain', name: 'Rain', icon: '🌧️', isPremium: false },
        { id: 'ocean', name: 'Ocean Waves', icon: '🌊', isPremium: false },
        { id: 'forest', name: 'Forest', icon: '🌲', isPremium: false },
        { id: 'fire', name: 'Crackling Fire', icon: '🔥', isPremium: true },
        { id: 'wind', name: 'Gentle Wind', icon: '💨', isPremium: false },
        { id: 'thunder', name: 'Distant Thunder', icon: '⛈️', isPremium: true },
        { id: 'birds', name: 'Morning Birds', icon: '🐦', isPremium: false },
        { id: 'stream', name: 'Babbling Brook', icon: '💧', isPremium: true },
    ];

    useEffect(() => {
        loadSleepData();
    }, []);

    const loadSleepData = async () => {
        try {
            const stored = await AsyncStorage.getItem(SLEEP_STORAGE_KEY);
            if (stored) {
                const data = JSON.parse(stored);
                setFavorites(data.favorites || []);
                setSleepHistory(data.history || []);
            }
        } catch (error) {
            console.error('Error loading sleep data:', error);
        } finally {
            setLoading(false);
        }
    };

    const saveSleepData = async (newFavorites, newHistory) => {
        try {
            await AsyncStorage.setItem(
                SLEEP_STORAGE_KEY,
                JSON.stringify({
                    favorites: newFavorites,
                    history: newHistory,
                })
            );
        } catch (error) {
            console.error('Error saving sleep data:', error);
        }
    };

    const toggleFavorite = async (storyId) => {
        const newFavorites = favorites.includes(storyId)
            ? favorites.filter((id) => id !== storyId)
            : [...favorites, storyId];

        setFavorites(newFavorites);
        await saveSleepData(newFavorites, sleepHistory);
    };

    const logSleepSession = async (storyId, duration) => {
        const session = {
            id: Date.now().toString(),
            storyId,
            duration,
            timestamp: new Date().toISOString(),
        };

        const newHistory = [session, ...sleepHistory].slice(0, 100); // Keep last 100
        setSleepHistory(newHistory);
        await saveSleepData(favorites, newHistory);
    };

    const getSleepStats = (days = 7) => {
        const now = new Date();
        const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

        const recentSessions = sleepHistory.filter(
            (session) => new Date(session.timestamp) >= cutoff
        );

        const totalMinutes = recentSessions.reduce(
            (sum, session) => sum + session.duration,
            0
        );

        const averagePerNight = recentSessions.length > 0
            ? totalMinutes / recentSessions.length
            : 0;

        return {
            totalSessions: recentSessions.length,
            totalMinutes,
            averagePerNight: Math.round(averagePerNight),
        };
    };

    const getRecommendedStory = () => {
        // Simple recommendation based on history
        if (sleepHistory.length === 0) {
            return sleepStories[0]; // Default to first story
        }

        // Find most listened category
        const categoryCount = {};
        sleepHistory.forEach((session) => {
            const story = sleepStories.find((s) => s.id === session.storyId);
            if (story) {
                categoryCount[story.category] = (categoryCount[story.category] || 0) + 1;
            }
        });

        const topCategory = Object.keys(categoryCount).reduce((a, b) =>
            categoryCount[a] > categoryCount[b] ? a : b
        );

        // Find unlistened story in top category
        const listenedIds = sleepHistory.map((s) => s.storyId);
        const recommended = sleepStories.find(
            (story) => story.category === topCategory && !listenedIds.includes(story.id)
        );

        return recommended || sleepStories[0];
    };

    const value = {
        sleepStories,
        ambientSounds,
        favorites,
        sleepHistory,
        bedtimeMode,
        loading,
        toggleFavorite,
        logSleepSession,
        getSleepStats,
        getRecommendedStory,
        setBedtimeMode,
    };

    return <SleepContext.Provider value={value}>{children}</SleepContext.Provider>;
};
