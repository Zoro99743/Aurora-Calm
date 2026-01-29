import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
    const [stats, setStats] = useState({
        minutes: 0,
        sessions: 0,
        streak: 0,
        points: 0,
        lastSessionDate: null,
        lastRewardDate: null
    });
    const [history, setHistory] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const savedStats = await AsyncStorage.getItem('@aurora_stats');
            const savedHistory = await AsyncStorage.getItem('@aurora_history');

            if (savedStats) {
                const parsed = JSON.parse(savedStats);
                // Backwards compatibility for basic stats
                setStats({
                    minutes: parsed.minutes || 0,
                    sessions: parsed.sessions || 0,
                    streak: parsed.streak || 0,
                    points: parsed.points || 0,
                    lastSessionDate: parsed.lastSessionDate || null,
                    lastRewardDate: parsed.lastRewardDate || null
                });
            }
            if (savedHistory) setHistory(JSON.parse(savedHistory));
        } catch (e) {
            console.error("Failed to load session data", e);
        }
    };

    const awardPoints = async (amount) => {
        const newStats = { ...stats, points: stats.points + amount };
        setStats(newStats);
        try {
            await AsyncStorage.setItem('@aurora_stats', JSON.stringify(newStats));
        } catch (e) {
            console.error("Failed to save points", e);
        }
    };

    const claimDailyReward = async () => {
        const today = new Date().toDateString();
        // Prevent double claiming
        if (stats.lastRewardDate === today) return false;

        const rewardPoints = 50 + (stats.streak * 10); // Base 50 + 10x streak bonus

        const newStats = {
            ...stats,
            points: stats.points + rewardPoints,
            lastRewardDate: today
        };

        setStats(newStats);
        try {
            await AsyncStorage.setItem('@aurora_stats', JSON.stringify(newStats));
        } catch (e) { console.error("Failed to save reward", e); }

        return rewardPoints;
    };

    const addSession = async (durationMinutes, type = 'Meditation') => {
        const today = new Date().toDateString();
        const newHistoryItem = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            duration: durationMinutes,
            type
        };

        const updatedHistory = [newHistoryItem, ...history];

        // Calculate Streak logic
        let newStreak = stats.streak;

        // Only update streak if it's the first session of the day
        if (stats.lastSessionDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            // If last session was yesterday, increment. Else if prior, reset to 1.
            // Note: If last session was today, we do nothing to streak.
            if (stats.lastSessionDate === yesterday.toDateString()) {
                newStreak += 1;
            } else {
                newStreak = 1;
            }
        }

        // If it's the very first session ever
        if (stats.sessions === 0) {
            newStreak = 1;
        }

        // Points calculation: 10 pts per minute + 20 pts base per session
        const sessionPoints = Math.round(durationMinutes * 10) + 20;

        const newStats = {
            ...stats,
            minutes: stats.minutes + Math.round(durationMinutes),
            sessions: stats.sessions + 1,
            streak: newStreak,
            points: stats.points + sessionPoints,
            lastSessionDate: today
        };

        setStats(newStats);
        setHistory(updatedHistory);

        try {
            await AsyncStorage.setItem('@aurora_stats', JSON.stringify(newStats));
            await AsyncStorage.setItem('@aurora_history', JSON.stringify(updatedHistory));
        } catch (e) {
            console.error("Failed to save session", e);
        }
    };

    return (
        <SessionContext.Provider value={{ stats, history, addSession, claimDailyReward, awardPoints }}>
            {children}
        </SessionContext.Provider>
    );
};

export const useSession = () => useContext(SessionContext);
