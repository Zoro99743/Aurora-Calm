/**
 * Rank Tier System
 * Calculate user rank based on completed sessions in rolling time periods
 */

// Rank thresholds - CUSTOMIZE THESE VALUES
export const RANK_THRESHOLDS = {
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

export const RANK_ORDER = ['PLATINUM', 'GOLD', 'SILVER']; // Highest to lowest

/**
 * Calculate user's current rank based on completed sessions
 * @param {Array} completedSessions - Array of session objects with completedAt timestamps
 * @returns {Object} - Rank info { rank, sessionsInPeriod, nextRank, progress }
 */
export const calculateUserRank = (completedSessions) => {
    if (!completedSessions || completedSessions.length === 0) {
        return {
            rank: null,
            rankName: 'Beginner',
            sessionsInPeriod: 0,
            nextRank: RANK_THRESHOLDS.SILVER,
            progress: 0,
            color: '#9CA3AF',
            gradient: ['#6B7280', '#9CA3AF'],
            icon: '🌱',
            description: 'Start your journey',
        };
    }

    const now = new Date();
    let currentRank = null;
    let currentRankKey = null;

    // Check ranks from highest to lowest
    for (const rankKey of RANK_ORDER) {
        const rankInfo = RANK_THRESHOLDS[rankKey];
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - rankInfo.daysWindow);

        // Count sessions in this time window
        const sessionsInWindow = completedSessions.filter(session => {
            const sessionDate = new Date(session.completedAt);
            return sessionDate >= cutoffDate && sessionDate <= now;
        }).length;

        // If user meets this rank's requirements, assign it
        if (sessionsInWindow >= rankInfo.sessionsRequired) {
            currentRank = rankInfo;
            currentRankKey = rankKey;
            break;
        }
    }

    // If no rank achieved, user is a beginner
    if (!currentRank) {
        const silverSessions = getSessionsInWindow(completedSessions, RANK_THRESHOLDS.SILVER.daysWindow);
        const progress = silverSessions.length / RANK_THRESHOLDS.SILVER.sessionsRequired;

        return {
            rank: null,
            rankName: 'Beginner',
            sessionsInPeriod: silverSessions.length,
            nextRank: RANK_THRESHOLDS.SILVER,
            progress: Math.min(progress, 1),
            color: '#9CA3AF',
            gradient: ['#6B7280', '#9CA3AF'],
            icon: '🌱',
            description: 'Start your journey',
        };
    }

    // Calculate progress to next rank
    const currentRankIndex = RANK_ORDER.indexOf(currentRankKey);
    const nextRankKey = currentRankIndex > 0 ? RANK_ORDER[currentRankIndex - 1] : null;
    const nextRank = nextRankKey ? RANK_THRESHOLDS[nextRankKey] : null;

    let progress = 1; // Default to 100% if at highest rank
    let sessionsInPeriod = 0;

    if (nextRank) {
        const sessionsInNextWindow = getSessionsInWindow(completedSessions, nextRank.daysWindow);
        sessionsInPeriod = sessionsInNextWindow.length;
        progress = sessionsInPeriod / nextRank.sessionsRequired;
    } else {
        // At highest rank, show current window sessions
        sessionsInPeriod = getSessionsInWindow(completedSessions, currentRank.daysWindow).length;
    }

    return {
        rank: currentRankKey,
        rankName: currentRank.name,
        sessionsInPeriod,
        nextRank,
        progress: Math.min(progress, 1),
        color: currentRank.color,
        gradient: currentRank.gradient,
        icon: currentRank.icon,
        description: currentRank.description,
    };
};

/**
 * Helper: Get sessions within a time window
 */
const getSessionsInWindow = (sessions, days) => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return sessions.filter(session => {
        const sessionDate = new Date(session.completedAt);
        return sessionDate >= cutoffDate;
    });
};

/**
 * Get all rank badges user has earned
 * @param {Array} completedSessions - Array of completed sessions
 * @returns {Array} - Array of rank badges earned
 */
export const getEarnedBadges = (completedSessions) => {
    const badges = [];

    for (const rankKey of RANK_ORDER) {
        const rankInfo = RANK_THRESHOLDS[rankKey];
        const sessionsInWindow = getSessionsInWindow(completedSessions, rankInfo.daysWindow);

        if (sessionsInWindow.length >= rankInfo.sessionsRequired) {
            badges.push({
                rank: rankKey,
                ...rankInfo,
                earnedAt: sessionsInWindow[rankInfo.sessionsRequired - 1]?.completedAt,
            });
        }
    }

    return badges;
};

/**
 * Generate shareable text for a rank achievement
 */
export const generateShareText = (rankName, sessionsCount) => {
    return `🧘‍♀️ I just achieved ${rankName} rank in my meditation journey! ${sessionsCount} sessions completed. Join me on the path to mindfulness! #Meditation #Mindfulness`;
};
