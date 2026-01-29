import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MoodContext = createContext();

export const useMood = () => {
    const context = useContext(MoodContext);
    if (!context) {
        throw new Error('useMood must be used within a MoodProvider');
    }
    return context;
};

const MOOD_STORAGE_KEY = '@aurora_calm_moods';

export const MoodProvider = ({ children }) => {
    const [moodHistory, setMoodHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    // Mood types with emoji and colors
    const moodTypes = {
        anxious: { emoji: '😰', label: 'Anxious', color: '#FF6B6B', value: 1 },
        stressed: { emoji: '😫', label: 'Stressed', color: '#FFA07A', value: 2 },
        neutral: { emoji: '😐', label: 'Neutral', color: '#FFD93D', value: 3 },
        calm: { emoji: '😌', label: 'Calm', color: '#6BCF7F', value: 4 },
        peaceful: { emoji: '😊', label: 'Peaceful', color: '#4ECDC4', value: 5 },
        blissful: { emoji: '🥰', label: 'Blissful', color: '#A78BFA', value: 6 },
    };

    useEffect(() => {
        loadMoodHistory();
    }, []);

    const loadMoodHistory = async () => {
        try {
            const stored = await AsyncStorage.getItem(MOOD_STORAGE_KEY);
            if (stored) {
                setMoodHistory(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Error loading mood history:', error);
        } finally {
            setLoading(false);
        }
    };

    const saveMoodHistory = async (newHistory) => {
        try {
            await AsyncStorage.setItem(MOOD_STORAGE_KEY, JSON.stringify(newHistory));
        } catch (error) {
            console.error('Error saving mood history:', error);
        }
    };

    const logMood = async (moodType, sessionType = 'meditation', notes = '') => {
        const newMood = {
            id: Date.now().toString(),
            type: moodType,
            sessionType,
            notes,
            timestamp: new Date().toISOString(),
        };

        const updated = [newMood, ...moodHistory];
        setMoodHistory(updated);
        await saveMoodHistory(updated);
        return newMood;
    };

    const getMoodStats = (days = 7) => {
        const now = new Date();
        const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

        const recentMoods = moodHistory.filter(
            (mood) => new Date(mood.timestamp) >= cutoff
        );

        if (recentMoods.length === 0) {
            return {
                average: 0,
                trend: 'neutral',
                distribution: {},
                totalSessions: 0,
            };
        }

        // Calculate average mood value
        const sum = recentMoods.reduce(
            (acc, mood) => acc + (moodTypes[mood.type]?.value || 3),
            0
        );
        const average = sum / recentMoods.length;

        // Calculate trend (comparing first half vs second half)
        const midpoint = Math.floor(recentMoods.length / 2);
        const firstHalf = recentMoods.slice(0, midpoint);
        const secondHalf = recentMoods.slice(midpoint);

        const firstAvg =
            firstHalf.reduce((acc, m) => acc + (moodTypes[m.type]?.value || 3), 0) /
            firstHalf.length;
        const secondAvg =
            secondHalf.reduce((acc, m) => acc + (moodTypes[m.type]?.value || 3), 0) /
            secondHalf.length;

        let trend = 'stable';
        if (secondAvg > firstAvg + 0.5) trend = 'improving';
        else if (secondAvg < firstAvg - 0.5) trend = 'declining';

        // Mood distribution
        const distribution = {};
        recentMoods.forEach((mood) => {
            distribution[mood.type] = (distribution[mood.type] || 0) + 1;
        });

        return {
            average,
            trend,
            distribution,
            totalSessions: recentMoods.length,
        };
    };

    const getRecommendation = () => {
        const stats = getMoodStats(7);

        if (stats.average < 2.5) {
            return {
                title: 'Focus on Stress Relief',
                description: 'Try our calming meditation sessions to reduce anxiety',
                suggestedSessions: ['Deep Breathing', 'Body Scan', 'Anxiety Relief'],
            };
        } else if (stats.average < 3.5) {
            return {
                title: 'Build Your Practice',
                description: 'Regular meditation can help improve your mood',
                suggestedSessions: ['Mindfulness', 'Gratitude', 'Morning Meditation'],
            };
        } else {
            return {
                title: 'Maintain Your Peace',
                description: 'Keep up your excellent practice!',
                suggestedSessions: ['Advanced Meditation', 'Loving Kindness', 'Visualization'],
            };
        }
    };

    const value = {
        moodHistory,
        moodTypes,
        loading,
        logMood,
        getMoodStats,
        getRecommendation,
    };

    return <MoodContext.Provider value={value}>{children}</MoodContext.Provider>;
};
