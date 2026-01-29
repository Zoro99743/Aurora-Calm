/**
 * EXAMPLE USAGE & INTEGRATION GUIDE
 * 
 * This file demonstrates how to use the new meditation app features
 * Copy and adapt these examples into your own code
 */

// ============================================
// 1. USING THE PLAYBACK HOOK
// ============================================

import { usePlayback } from '../hooks/usePlayback';

function MyPlayerComponent() {
    const handleComplete = () => {
        console.log('Session completed!');
        // Navigate to dashboard or show completion message
    };

    const {
        isPlaying,
        isLoading,
        error,
        position,
        targetDuration,
        remainingTime,
        progress,
        togglePlayPause,
        formatTime,
    } = usePlayback(
        'https://example.com/meditation-audio.mp3',  // Audio URL
        10,                                            // Duration in minutes
        handleComplete                                 // Completion callback
    );

    return (
        <View>
            <Text>Time Remaining: {formatTime(remainingTime)}</Text>
            <Text>Progress: {Math.round(progress * 100)}%</Text>
            <Button
                title={isPlaying ? 'Pause' : 'Play'}
                onPress={togglePlayPause}
                disabled={isLoading}
            />
            {error && <Text>Error: {error}</Text>}
        </View>
    );
}

// ============================================
// 2. SAVING A COMPLETED SESSION
// ============================================

import { addCompletedSession, syncSessionToAPI } from '../utils/storage';

async function completeSession(sessionData) {
    try {
        // Save locally
        const completedSession = await addCompletedSession({
            sessionId: sessionData._id,
            sessionTitle: sessionData.title,
            durationMinutes: sessionData.durationMinutes,
        });

        console.log('Session saved locally:', completedSession);

        // Sync to API (optional, will use placeholder if not implemented)
        const apiResult = await syncSessionToAPI(completedSession);
        console.log('API sync result:', apiResult);

        return completedSession;
    } catch (error) {
        console.error('Error completing session:', error);
        throw error;
    }
}

// Example usage:
const session = {
    _id: '507f1f77bcf86cd799439011',
    title: 'Morning Meditation',
    durationMinutes: 15,
};

completeSession(session);

// ============================================
// 3. GETTING USER STATS & RANK
// ============================================

import { getCompletedSessions, getUserStats } from '../utils/storage';
import { calculateUserRank, getEarnedBadges } from '../utils/rankCalculator';

async function displayUserProgress() {
    // Get all completed sessions
    const sessions = await getCompletedSessions();
    console.log('Total sessions:', sessions.length);

    // Get user stats
    const stats = await getUserStats();
    console.log('User stats:', stats);

    // Calculate current rank
    const rankInfo = calculateUserRank(sessions);
    console.log('Current rank:', rankInfo.rankName);
    console.log('Progress to next rank:', Math.round(rankInfo.progress * 100) + '%');

    // Get earned badges
    const badges = getEarnedBadges(sessions);
    console.log('Earned badges:', badges.map(b => b.name));

    return { stats, rankInfo, badges };
}

// ============================================
// 4. FILTERING SESSIONS BY DATE
// ============================================

import { getSessionsInLastDays } from '../utils/storage';

async function getRecentSessions() {
    // Get sessions from last 7 days
    const lastWeek = await getSessionsInLastDays(7);
    console.log('Sessions this week:', lastWeek.length);

    // Get sessions from last 30 days
    const lastMonth = await getSessionsInLastDays(30);
    console.log('Sessions this month:', lastMonth.length);

    return { lastWeek, lastMonth };
}

// ============================================
// 5. SHARING A RANK ACHIEVEMENT
// ============================================

import { Share } from 'react-native';
import { generateShareText } from '../utils/rankCalculator';

async function shareRankAchievement(rankName, sessionsCount) {
    try {
        const shareText = generateShareText(rankName, sessionsCount);

        const result = await Share.share({
            message: shareText,
            title: `${rankName} Rank Achievement!`,
        });

        if (result.action === Share.sharedAction) {
            console.log('Shared successfully!');
        }
    } catch (error) {
        console.error('Error sharing:', error);
    }
}

// Example usage:
shareRankAchievement('Gold', 25);

// ============================================
// 6. CUSTOM RANK THRESHOLDS
// ============================================

// To create custom rank thresholds, edit rankCalculator.js:

const CUSTOM_RANK_THRESHOLDS = {
    BEGINNER: {
        name: 'Beginner',
        sessionsRequired: 1,
        daysWindow: 7,
        color: '#9CA3AF',
        gradient: ['#6B7280', '#9CA3AF'],
        icon: '🌱',
        description: '1 session in 7 days',
    },
    BRONZE: {
        name: 'Bronze',
        sessionsRequired: 5,
        daysWindow: 14,
        color: '#CD7F32',
        gradient: ['#B87333', '#CD7F32'],
        icon: '🥉',
        description: '5 sessions in 14 days',
    },
    SILVER: {
        name: 'Silver',
        sessionsRequired: 10,
        daysWindow: 30,
        color: '#C0C0C0',
        gradient: ['#B4B4B4', '#E8E8E8'],
        icon: '🥈',
        description: '10 sessions in 30 days',
    },
    GOLD: {
        name: 'Gold',
        sessionsRequired: 20,
        daysWindow: 60,
        color: '#FFD700',
        gradient: ['#FFA500', '#FFD700'],
        icon: '🥇',
        description: '20 sessions in 60 days',
    },
    PLATINUM: {
        name: 'Platinum',
        sessionsRequired: 30,
        daysWindow: 90,
        color: '#E5E4E2',
        gradient: ['#B9F2FF', '#E5E4E2'],
        icon: '💎',
        description: '30 sessions in 90 days',
    },
};

const CUSTOM_RANK_ORDER = ['PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'BEGINNER'];

// ============================================
// 7. TESTING: ADD MOCK SESSIONS
// ============================================

import { addCompletedSession } from '../utils/storage';

async function addMockSessions() {
    const now = new Date();
    const sessions = [];

    // Add 15 sessions over the last 30 days
    for (let i = 0; i < 15; i++) {
        const date = new Date(now);
        date.setDate(date.getDate() - (i * 2)); // Every 2 days

        const session = await addCompletedSession({
            sessionId: `mock-${i}`,
            sessionTitle: `Mock Session ${i + 1}`,
            durationMinutes: 10,
            completedAt: date.toISOString(), // Override timestamp
        });

        sessions.push(session);
    }

    console.log(`Added ${sessions.length} mock sessions`);
    return sessions;
}

// Usage:
// addMockSessions().then(() => console.log('Done!'));

// ============================================
// 8. TESTING: CLEAR ALL DATA
// ============================================

import { clearAllData } from '../utils/storage';

async function resetApp() {
    try {
        await clearAllData();
        console.log('All data cleared!');
    } catch (error) {
        console.error('Error clearing data:', error);
    }
}

// Usage:
// resetApp();

// ============================================
// 9. NAVIGATION FLOW EXAMPLE
// ============================================

// In your SessionsScreen:
function SessionsScreen({ navigation }) {
    const handleSessionPress = (session) => {
        navigation.navigate('Player', { session });
    };

    return (
        <View>
            {sessions.map(session => (
                <TouchableOpacity
                    key={session._id}
                    onPress={() => handleSessionPress(session)}
                >
                    <Text>{session.title}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}

// In your SessionPlayerScreen:
function SessionPlayerScreen({ route, navigation }) {
    const { session } = route.params;

    const handleComplete = async () => {
        // Save session
        await addCompletedSession({
            sessionId: session._id,
            sessionTitle: session.title,
            durationMinutes: session.durationMinutes,
        });

        // Navigate to dashboard
        navigation.replace('Dashboard');
    };

    const { togglePlayPause } = usePlayback(
        session.audioUrl,
        session.durationMinutes,
        handleComplete
    );

    return (
        <View>
            <Button title="Play" onPress={togglePlayPause} />
        </View>
    );
}

// ============================================
// 10. CUSTOM SHARE MESSAGES
// ============================================

import { Share } from 'react-native';

// For session completion:
async function shareSessionCompletion(session) {
    const message = `
🧘‍♀️ Just completed a ${session.durationMinutes}-minute meditation!
Session: "${session.sessionTitle}"

Join me on my mindfulness journey!
#Meditation #Mindfulness #InnerPeace
  `.trim();

    await Share.share({
        message,
        title: 'Meditation Session Completed',
    });
}

// For rank achievement:
async function shareRankWithCustomMessage(rank) {
    const message = `
✨ Achievement Unlocked! ✨

I just reached ${rank.name} rank in my meditation practice!
${rank.icon} ${rank.description}

Consistency is key to inner peace 🧘‍♀️

#MeditationJourney #Mindfulness #${rank.name}Rank
  `.trim();

    await Share.share({
        message,
        title: `${rank.name} Rank Achievement!`,
    });
}

// ============================================
// 11. BACKEND API INTEGRATION EXAMPLE
// ============================================

import api from '../services/api';

// Update storage.js with these implementations:

export const syncSessionToAPI = async (sessionData) => {
    try {
        const response = await api.post('/sessions/complete', {
            sessionId: sessionData.sessionId,
            sessionTitle: sessionData.sessionTitle,
            completedAt: sessionData.completedAt,
            durationMinutes: sessionData.durationMinutes,
        });

        return { success: true, data: response.data };
    } catch (error) {
        console.error('API sync error:', error);
        return { success: false, error: error.message };
    }
};

export const fetchUserStatsFromAPI = async (userId) => {
    try {
        const response = await api.get(`/users/${userId}/stats`);
        return response.data;
    } catch (error) {
        console.error('API fetch error:', error);
        return null;
    }
};

// ============================================
// 12. EXAMPLE SESSION OBJECT STRUCTURE
// ============================================

const exampleSession = {
    _id: '507f1f77bcf86cd799439011',
    title: 'Morning Meditation',
    description: 'Start your day with calm and focus',
    durationMinutes: 10,
    audioUrl: 'https://example.com/audio/morning-meditation.mp3',
    theme: 'calm',
    category: 'mindfulness',
    instructor: 'Jane Doe',
    difficulty: 'beginner',
};

// ============================================
// 13. EXAMPLE COMPLETED SESSION STRUCTURE
// ============================================

const exampleCompletedSession = {
    sessionId: '507f1f77bcf86cd799439011',
    sessionTitle: 'Morning Meditation',
    completedAt: '2025-12-12T07:30:00.000Z',
    durationMinutes: 10,
};

// ============================================
// 14. EXAMPLE RANK INFO STRUCTURE
// ============================================

const exampleRankInfo = {
    rank: 'GOLD',
    rankName: 'Gold',
    sessionsInPeriod: 18,
    nextRank: {
        name: 'Platinum',
        sessionsRequired: 30,
        daysWindow: 90,
    },
    progress: 0.6,  // 60% to next rank
    color: '#FFD700',
    gradient: ['#FFA500', '#FFD700'],
    icon: '🥇',
    description: '20 sessions in 60 days',
};

// ============================================
// 15. TROUBLESHOOTING HELPERS
// ============================================

// Check if audio is accessible:
async function testAudioUrl(url) {
    try {
        const { sound } = await Audio.Sound.createAsync({ uri: url });
        console.log('Audio loaded successfully!');
        await sound.unloadAsync();
        return true;
    } catch (error) {
        console.error('Audio load failed:', error);
        return false;
    }
}

// Check AsyncStorage data:
async function debugStorage() {
    const sessions = await getCompletedSessions();
    const stats = await getUserStats();

    console.log('=== STORAGE DEBUG ===');
    console.log('Total sessions:', sessions.length);
    console.log('User stats:', stats);
    console.log('Sessions:', JSON.stringify(sessions, null, 2));
    console.log('===================');
}

// Test rank calculation:
async function testRankCalculation() {
    const sessions = await getCompletedSessions();
    const rank = calculateUserRank(sessions);

    console.log('=== RANK DEBUG ===');
    console.log('Current rank:', rank.rankName);
    console.log('Sessions in period:', rank.sessionsInPeriod);
    console.log('Progress:', Math.round(rank.progress * 100) + '%');
    console.log('Next rank:', rank.nextRank?.name || 'Max rank achieved');
    console.log('==================');
}

// ============================================
// END OF EXAMPLES
// ============================================

export {
    MyPlayerComponent,
    completeSession,
    displayUserProgress,
    getRecentSessions,
    shareRankAchievement,
    addMockSessions,
    resetApp,
    shareSessionCompletion,
    shareRankWithCustomMessage,
    testAudioUrl,
    debugStorage,
    testRankCalculation,
};
