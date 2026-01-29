import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AchievementContext = createContext();

export const useAchievement = () => {
    const context = useContext(AchievementContext);
    if (!context) {
        throw new Error('useAchievement must be used within an AchievementProvider');
    }
    return context;
};

const ACHIEVEMENT_STORAGE_KEY = '@aurora_calm_achievements';
const STREAK_STORAGE_KEY = '@aurora_calm_streak';

export const AchievementProvider = ({ children }) => {
    const [achievements, setAchievements] = useState([]);
    const [streak, setStreak] = useState({
        current: 0,
        longest: 0,
        lastSessionDate: null,
    });
    const [totalMinutes, setTotalMinutes] = useState(0);
    const [totalSessions, setTotalSessions] = useState(0);
    const [loading, setLoading] = useState(true);

    // Achievement definitions
    const achievementDefinitions = [
        {
            id: 'first_session',
            title: 'First Steps',
            description: 'Complete your first meditation session',
            icon: '🌱',
            requirement: { type: 'sessions', count: 1 },
            points: 10,
        },
        {
            id: 'week_warrior',
            title: 'Week Warrior',
            description: 'Maintain a 7-day streak',
            icon: '🔥',
            requirement: { type: 'streak', count: 7 },
            points: 50,
        },
        {
            id: 'month_master',
            title: 'Month Master',
            description: 'Maintain a 30-day streak',
            icon: '⭐',
            requirement: { type: 'streak', count: 30 },
            points: 200,
        },
        {
            id: 'zen_master',
            title: 'Zen Master',
            description: 'Maintain a 100-day streak',
            icon: '👑',
            requirement: { type: 'streak', count: 100 },
            points: 1000,
        },
        {
            id: 'ten_sessions',
            title: 'Getting Started',
            description: 'Complete 10 meditation sessions',
            icon: '🎯',
            requirement: { type: 'sessions', count: 10 },
            points: 25,
        },
        {
            id: 'fifty_sessions',
            title: 'Dedicated Practitioner',
            description: 'Complete 50 meditation sessions',
            icon: '💎',
            requirement: { type: 'sessions', count: 50 },
            points: 100,
        },
        {
            id: 'hundred_sessions',
            title: 'Meditation Guru',
            description: 'Complete 100 meditation sessions',
            icon: '🏆',
            requirement: { type: 'sessions', count: 100 },
            points: 250,
        },
        {
            id: 'hour_meditator',
            title: 'Hour of Peace',
            description: 'Meditate for 60 total minutes',
            icon: '⏰',
            requirement: { type: 'minutes', count: 60 },
            points: 30,
        },
        {
            id: 'ten_hours',
            title: 'Time Master',
            description: 'Meditate for 600 total minutes',
            icon: '⌛',
            requirement: { type: 'minutes', count: 600 },
            points: 150,
        },
        {
            id: 'early_bird',
            title: 'Early Bird',
            description: 'Complete 5 morning sessions (before 9 AM)',
            icon: '🌅',
            requirement: { type: 'morning', count: 5 },
            points: 40,
        },
        {
            id: 'night_owl',
            title: 'Night Owl',
            description: 'Complete 5 evening sessions (after 8 PM)',
            icon: '🌙',
            requirement: { type: 'evening', count: 5 },
            points: 40,
        },
        {
            id: 'variety_seeker',
            title: 'Variety Seeker',
            description: 'Try 5 different meditation types',
            icon: '🎨',
            requirement: { type: 'variety', count: 5 },
            points: 60,
        },
    ];

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [achievementsData, streakData] = await Promise.all([
                AsyncStorage.getItem(ACHIEVEMENT_STORAGE_KEY),
                AsyncStorage.getItem(STREAK_STORAGE_KEY),
            ]);

            if (achievementsData) {
                const parsed = JSON.parse(achievementsData);
                setAchievements(parsed.unlocked || []);
                setTotalMinutes(parsed.totalMinutes || 0);
                setTotalSessions(parsed.totalSessions || 0);
            }

            if (streakData) {
                setStreak(JSON.parse(streakData));
            }
        } catch (error) {
            console.error('Error loading achievement data:', error);
        } finally {
            setLoading(false);
        }
    };

    const saveData = async (newAchievements, newStreak, minutes, sessions) => {
        try {
            await Promise.all([
                AsyncStorage.setItem(
                    ACHIEVEMENT_STORAGE_KEY,
                    JSON.stringify({
                        unlocked: newAchievements,
                        totalMinutes: minutes,
                        totalSessions: sessions,
                    })
                ),
                AsyncStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(newStreak)),
            ]);
        } catch (error) {
            console.error('Error saving achievement data:', error);
        }
    };

    const updateStreak = () => {
        const today = new Date().toDateString();
        const lastDate = streak.lastSessionDate
            ? new Date(streak.lastSessionDate).toDateString()
            : null;

        let newStreak = { ...streak };

        if (lastDate === today) {
            // Already meditated today, no change
            return newStreak;
        }

        const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();

        if (lastDate === yesterday || !lastDate) {
            // Continue streak
            newStreak.current += 1;
            newStreak.longest = Math.max(newStreak.longest, newStreak.current);
        } else {
            // Streak broken
            newStreak.current = 1;
        }

        newStreak.lastSessionDate = new Date().toISOString();
        setStreak(newStreak);
        return newStreak;
    };

    const logSession = async (durationMinutes, sessionType = 'meditation') => {
        const newStreak = updateStreak();
        const newTotalMinutes = totalMinutes + durationMinutes;
        const newTotalSessions = totalSessions + 1;

        setTotalMinutes(newTotalMinutes);
        setTotalSessions(newTotalSessions);

        // Check for new achievements
        const newlyUnlocked = [];

        achievementDefinitions.forEach((def) => {
            if (achievements.find((a) => a.id === def.id)) {
                return; // Already unlocked
            }

            let unlocked = false;

            switch (def.requirement.type) {
                case 'sessions':
                    unlocked = newTotalSessions >= def.requirement.count;
                    break;
                case 'streak':
                    unlocked = newStreak.current >= def.requirement.count;
                    break;
                case 'minutes':
                    unlocked = newTotalMinutes >= def.requirement.count;
                    break;
                // Add more complex checks for morning, evening, variety later
            }

            if (unlocked) {
                newlyUnlocked.push({
                    ...def,
                    unlockedAt: new Date().toISOString(),
                });
            }
        });

        if (newlyUnlocked.length > 0) {
            const updatedAchievements = [...achievements, ...newlyUnlocked];
            setAchievements(updatedAchievements);
            await saveData(updatedAchievements, newStreak, newTotalMinutes, newTotalSessions);
            return newlyUnlocked;
        }

        await saveData(achievements, newStreak, newTotalMinutes, newTotalSessions);
        return [];
    };

    const getTotalPoints = () => {
        return achievements.reduce((sum, achievement) => {
            const def = achievementDefinitions.find((d) => d.id === achievement.id);
            return sum + (def?.points || 0);
        }, 0);
    };

    const getProgress = (achievementId) => {
        const def = achievementDefinitions.find((d) => d.id === achievementId);
        if (!def) return 0;

        switch (def.requirement.type) {
            case 'sessions':
                return Math.min(1, totalSessions / def.requirement.count);
            case 'streak':
                return Math.min(1, streak.current / def.requirement.count);
            case 'minutes':
                return Math.min(1, totalMinutes / def.requirement.count);
            default:
                return 0;
        }
    };

    const value = {
        achievements,
        achievementDefinitions,
        streak,
        totalMinutes,
        totalSessions,
        loading,
        logSession,
        getTotalPoints,
        getProgress,
    };

    return (
        <AchievementContext.Provider value={value}>
            {children}
        </AchievementContext.Provider>
    );
};
