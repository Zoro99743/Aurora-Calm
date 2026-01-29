import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAchievement } from '../context/AchievementContext';
import { useTheme } from '../context/ThemeContext';
import ScreenWrapper from '../components/ScreenWrapper';

const { width } = Dimensions.get('window');

const AchievementsScreen = ({ navigation }) => {
    const {
        achievements,
        achievementDefinitions,
        streak,
        totalMinutes,
        totalSessions,
        getTotalPoints,
        getProgress,
    } = useAchievement();
    const { theme } = useTheme();

    const totalPoints = getTotalPoints();
    const unlockedCount = achievements.length;
    const totalCount = achievementDefinitions.length;

    const getStreakMessage = () => {
        if (streak.current === 0) return 'Start your journey today!';
        if (streak.current === 1) return 'Great start! Keep going!';
        if (streak.current < 7) return `${streak.current} days strong!`;
        if (streak.current < 30) return `Amazing ${streak.current}-day streak!`;
        return `Incredible ${streak.current}-day streak! 🔥`;
    };

    return (
        <ScreenWrapper>
            <LinearGradient
                colors={[theme.colors.background, theme.colors.surface]}
                style={styles.container}
            >
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        Achievements
                    </Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView
                    style={styles.content}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {/* Streak Card */}
                    <LinearGradient
                        colors={['#FF6B6B', '#FF8E53']}
                        style={styles.streakCard}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.streakHeader}>
                            <Text style={styles.streakEmoji}>🔥</Text>
                            <View style={styles.streakInfo}>
                                <Text style={styles.streakTitle}>Current Streak</Text>
                                <Text style={styles.streakDays}>{streak.current} Days</Text>
                                <Text style={styles.streakMessage}>{getStreakMessage()}</Text>
                            </View>
                        </View>
                        <View style={styles.streakStats}>
                            <View style={styles.streakStatItem}>
                                <Text style={styles.streakStatValue}>{streak.longest}</Text>
                                <Text style={styles.streakStatLabel}>Longest</Text>
                            </View>
                            <View style={styles.streakDivider} />
                            <View style={styles.streakStatItem}>
                                <Text style={styles.streakStatValue}>{totalSessions}</Text>
                                <Text style={styles.streakStatLabel}>Sessions</Text>
                            </View>
                            <View style={styles.streakDivider} />
                            <View style={styles.streakStatItem}>
                                <Text style={styles.streakStatValue}>
                                    {Math.floor(totalMinutes / 60)}h
                                </Text>
                                <Text style={styles.streakStatLabel}>Total Time</Text>
                            </View>
                        </View>
                    </LinearGradient>

                    {/* Points Card */}
                    <View
                        style={[
                            styles.pointsCard,
                            { backgroundColor: theme.colors.surface + '80' },
                        ]}
                    >
                        <View style={styles.pointsContent}>
                            <Ionicons name="star" size={32} color="#FFD93D" />
                            <View style={styles.pointsInfo}>
                                <Text style={[styles.pointsValue, { color: theme.colors.text }]}>
                                    {totalPoints} Points
                                </Text>
                                <Text
                                    style={[
                                        styles.pointsLabel,
                                        { color: theme.colors.text + 'CC' },
                                    ]}
                                >
                                    {unlockedCount} of {totalCount} achievements unlocked
                                </Text>
                            </View>
                        </View>
                        <View style={styles.progressBarContainer}>
                            <View
                                style={[
                                    styles.progressBar,
                                    {
                                        width: `${(unlockedCount / totalCount) * 100}%`,
                                        backgroundColor: theme.colors.primary,
                                    },
                                ]}
                            />
                        </View>
                    </View>

                    {/* Achievements List */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                            All Achievements
                        </Text>

                        {achievementDefinitions.map((achievement) => {
                            const isUnlocked = achievements.find((a) => a.id === achievement.id);
                            const progress = getProgress(achievement.id);

                            return (
                                <View
                                    key={achievement.id}
                                    style={[
                                        styles.achievementCard,
                                        {
                                            backgroundColor: isUnlocked
                                                ? theme.colors.primary + '30'
                                                : theme.colors.surface + '60',
                                            opacity: isUnlocked ? 1 : 0.6,
                                        },
                                    ]}
                                >
                                    <View style={styles.achievementIcon}>
                                        <Text style={styles.achievementEmoji}>
                                            {achievement.icon}
                                        </Text>
                                        {isUnlocked && (
                                            <View style={styles.unlockedBadge}>
                                                <Ionicons
                                                    name="checkmark-circle"
                                                    size={20}
                                                    color="#4ECDC4"
                                                />
                                            </View>
                                        )}
                                    </View>

                                    <View style={styles.achievementInfo}>
                                        <Text
                                            style={[
                                                styles.achievementTitle,
                                                { color: theme.colors.text },
                                            ]}
                                        >
                                            {achievement.title}
                                        </Text>
                                        <Text
                                            style={[
                                                styles.achievementDescription,
                                                { color: theme.colors.text + 'CC' },
                                            ]}
                                        >
                                            {achievement.description}
                                        </Text>

                                        {!isUnlocked && (
                                            <View style={styles.progressContainer}>
                                                <View
                                                    style={[
                                                        styles.progressBarBg,
                                                        { backgroundColor: theme.colors.surface },
                                                    ]}
                                                >
                                                    <View
                                                        style={[
                                                            styles.progressBarFill,
                                                            {
                                                                width: `${progress * 100}%`,
                                                                backgroundColor: theme.colors.primary,
                                                            },
                                                        ]}
                                                    />
                                                </View>
                                                <Text
                                                    style={[
                                                        styles.progressText,
                                                        { color: theme.colors.text },
                                                    ]}
                                                >
                                                    {Math.round(progress * 100)}%
                                                </Text>
                                            </View>
                                        )}

                                        {isUnlocked && (
                                            <Text
                                                style={[
                                                    styles.unlockedDate,
                                                    { color: theme.colors.text + '80' },
                                                ]}
                                            >
                                                Unlocked{' '}
                                                {new Date(isUnlocked.unlockedAt).toLocaleDateString()}
                                            </Text>
                                        )}
                                    </View>

                                    <View style={styles.achievementPoints}>
                                        <Ionicons name="star" size={16} color="#FFD93D" />
                                        <Text
                                            style={[
                                                styles.pointsText,
                                                { color: theme.colors.text },
                                            ]}
                                        >
                                            {achievement.points}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>

                    {/* Motivational Message */}
                    <View
                        style={[
                            styles.motivationCard,
                            { backgroundColor: theme.colors.primary + '20' },
                        ]}
                    >
                        <Text style={styles.motivationEmoji}>✨</Text>
                        <Text style={[styles.motivationText, { color: theme.colors.text }]}>
                            {unlockedCount === 0
                                ? 'Start your meditation journey to unlock achievements!'
                                : unlockedCount === totalCount
                                    ? 'Congratulations! You\'ve unlocked all achievements! 🎉'
                                    : `Keep going! ${totalCount - unlockedCount} more to unlock!`}
                        </Text>
                    </View>
                </ScrollView>
            </LinearGradient>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    backButton: {
        padding: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    streakCard: {
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
    },
    streakHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    streakEmoji: {
        fontSize: 60,
        marginRight: 20,
    },
    streakInfo: {
        flex: 1,
    },
    streakTitle: {
        fontSize: 16,
        color: '#FFF',
        marginBottom: 4,
    },
    streakDays: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 4,
    },
    streakMessage: {
        fontSize: 14,
        color: '#FFF',
        opacity: 0.9,
    },
    streakStats: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
        padding: 15,
    },
    streakStatItem: {
        flex: 1,
        alignItems: 'center',
    },
    streakStatValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 4,
    },
    streakStatLabel: {
        fontSize: 12,
        color: '#FFF',
        opacity: 0.8,
    },
    streakDivider: {
        width: 1,
        backgroundColor: 'rgba(255,255,255,0.3)',
        marginHorizontal: 10,
    },
    pointsCard: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 30,
    },
    pointsContent: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    pointsInfo: {
        marginLeft: 15,
        flex: 1,
    },
    pointsValue: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    pointsLabel: {
        fontSize: 14,
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        borderRadius: 4,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 15,
    },
    achievementCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    achievementIcon: {
        position: 'relative',
        marginRight: 15,
    },
    achievementEmoji: {
        fontSize: 40,
    },
    unlockedBadge: {
        position: 'absolute',
        bottom: -4,
        right: -4,
        backgroundColor: '#FFF',
        borderRadius: 10,
    },
    achievementInfo: {
        flex: 1,
    },
    achievementTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    achievementDescription: {
        fontSize: 13,
        marginBottom: 8,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    progressBarBg: {
        flex: 1,
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
        marginRight: 8,
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    progressText: {
        fontSize: 12,
        fontWeight: '600',
        width: 40,
    },
    unlockedDate: {
        fontSize: 11,
        marginTop: 4,
    },
    achievementPoints: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 217, 61, 0.2)',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
    },
    pointsText: {
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 4,
    },
    motivationCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderRadius: 16,
        marginBottom: 20,
    },
    motivationEmoji: {
        fontSize: 32,
        marginRight: 15,
    },
    motivationText: {
        flex: 1,
        fontSize: 15,
        lineHeight: 22,
    },
});

export default AchievementsScreen;
