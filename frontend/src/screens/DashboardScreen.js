import React, { useContext, useEffect, useState, useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Animated,
    Dimensions,
    Share,
    RefreshControl,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import { ThemeContext } from '../contexts/ThemeContext';
import { AuthContext } from '../contexts/AuthContext';
import {
    getCompletedSessions,
    getUserStats,
    getSessionsInLastDays,
} from '../utils/storage';
import {
    calculateUserRank,
    getEarnedBadges,
    generateShareText,
    RANK_THRESHOLDS,
} from '../utils/rankCalculator';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
    const { theme } = useContext(ThemeContext);
    const { user, logout } = useContext(AuthContext);

    const [stats, setStats] = useState({ totalSessions: 0 });
    const [rankInfo, setRankInfo] = useState(null);
    const [badges, setBadges] = useState([]);
    const [completedSessions, setCompletedSessions] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    // Animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;

    // Load user data
    const loadData = async () => {
        try {
            const [userStats, sessions] = await Promise.all([
                getUserStats(),
                getCompletedSessions(),
            ]);

            setStats(userStats);
            setCompletedSessions(sessions);

            // Calculate rank
            const rank = calculateUserRank(sessions);
            setRankInfo(rank);

            // Get earned badges
            const earnedBadges = getEarnedBadges(sessions);
            setBadges(earnedBadges);
        } catch (error) {
            console.error('Error loading dashboard data:', error);
            Alert.alert('Error', 'Failed to load dashboard data');
        }
    };

    useEffect(() => {
        loadData();

        // Entrance animations
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const onRefresh = async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    };

    const handleLogout = () => {
        logout(() => navigation.reset({ index: 0, routes: [{ name: 'Auth' }] }));
    };

    const handleShare = async (badge) => {
        try {
            const shareText = generateShareText(badge.name, badge.sessionsRequired);
            await Share.share({
                message: shareText,
                title: `${badge.name} Rank Achievement!`,
            });
        } catch (error) {
            console.error('Error sharing:', error);
        }
    };

    const handleShareSession = async (session) => {
        try {
            const shareText = `🧘‍♀️ Just completed a ${session.durationMinutes}-minute meditation session: "${session.sessionTitle}"! #Meditation #Mindfulness`;
            await Share.share({
                message: shareText,
                title: 'Meditation Session Completed!',
            });
        } catch (error) {
            console.error('Error sharing session:', error);
        }
    };

    if (!rankInfo) {
        return (
            <GradientBackground colors={theme.background}>
                <View style={styles.loadingContainer}>
                    <Text style={[styles.loadingText, { color: theme.text }]}>Loading...</Text>
                </View>
            </GradientBackground>
        );
    }

    return (
        <GradientBackground colors={theme.background}>
            <ScrollView
                style={styles.container}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.secondary} />
                }
            >
                <Animated.View style={{ opacity: fadeAnim }}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View>
                            <Text style={[styles.greeting, { color: theme.muted }]}>Welcome back,</Text>
                            <Text style={[styles.userName, { color: theme.text }]}>{user?.name || 'Meditator'}</Text>
                        </View>
                        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                            <Text style={{ color: theme.secondary, fontSize: 14 }}>Logout</Text>
                        </TouchableOpacity>
                    </View>

                    {/* User Avatar Circle */}
                    <Animated.View
                        style={[
                            styles.avatarContainer,
                            {
                                transform: [{ scale: scaleAnim }],
                            },
                        ]}
                    >
                        <LinearGradient
                            colors={rankInfo.gradient}
                            style={styles.avatarGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <Text style={styles.avatarEmoji}>
                                {user?.avatar || rankInfo.icon}
                            </Text>
                        </LinearGradient>
                    </Animated.View>

                    {/* Rank Card */}
                    <Animated.View
                        style={{
                            transform: [{ translateY: slideAnim }],
                        }}
                    >
                        <GlassCard style={styles.rankCard}>
                            <View style={styles.rankHeader}>
                                <View>
                                    <Text style={[styles.rankLabel, { color: theme.muted }]}>Current Rank</Text>
                                    <View style={styles.rankTitleRow}>
                                        <Text style={styles.rankIcon}>{rankInfo.icon}</Text>
                                        <Text style={[styles.rankTitle, { color: theme.text }]}>
                                            {rankInfo.rankName}
                                        </Text>
                                    </View>
                                    <Text style={[styles.rankDescription, { color: theme.muted }]}>
                                        {rankInfo.description}
                                    </Text>
                                </View>
                            </View>

                            {/* Progress to Next Rank */}
                            {rankInfo.nextRank && (
                                <View style={styles.progressSection}>
                                    <View style={styles.progressHeader}>
                                        <Text style={[styles.progressLabel, { color: theme.muted }]}>
                                            Progress to {rankInfo.nextRank.name}
                                        </Text>
                                        <Text style={[styles.progressPercentage, { color: theme.secondary }]}>
                                            {Math.round(rankInfo.progress * 100)}%
                                        </Text>
                                    </View>
                                    <View style={[styles.progressBarBg, { backgroundColor: theme.border }]}>
                                        <Animated.View
                                            style={[
                                                styles.progressBarFill,
                                                {
                                                    width: `${rankInfo.progress * 100}%`,
                                                    backgroundColor: theme.secondary,
                                                },
                                            ]}
                                        />
                                    </View>
                                    <Text style={[styles.progressText, { color: theme.muted }]}>
                                        {rankInfo.sessionsInPeriod} / {rankInfo.nextRank.sessionsRequired} sessions
                                    </Text>
                                </View>
                            )}

                            {/* At Max Rank */}
                            {!rankInfo.nextRank && rankInfo.rank && (
                                <View style={styles.maxRankBadge}>
                                    <Text style={[styles.maxRankText, { color: theme.secondary }]}>
                                        ✨ Maximum Rank Achieved! ✨
                                    </Text>
                                </View>
                            )}
                        </GlassCard>
                    </Animated.View>

                    {/* Stats Grid */}
                    <View style={styles.statsGrid}>
                        <GlassCard style={styles.statCard}>
                            <Text style={[styles.statNumber, { color: theme.text }]}>
                                {stats.totalSessions}
                            </Text>
                            <Text style={[styles.statLabel, { color: theme.muted }]}>Total Sessions</Text>
                        </GlassCard>

                        <GlassCard style={styles.statCard}>
                            <Text style={[styles.statNumber, { color: theme.text }]}>
                                {completedSessions.filter(s => {
                                    const date = new Date(s.completedAt);
                                    const today = new Date();
                                    return date.toDateString() === today.toDateString();
                                }).length}
                            </Text>
                            <Text style={[styles.statLabel, { color: theme.muted }]}>Today</Text>
                        </GlassCard>

                        <GlassCard style={styles.statCard}>
                            <Text style={[styles.statNumber, { color: theme.text }]}>
                                {badges.length}
                            </Text>
                            <Text style={[styles.statLabel, { color: theme.muted }]}>Badges Earned</Text>
                        </GlassCard>
                    </View>

                    {/* Earned Badges Section */}
                    {badges.length > 0 && (
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: theme.text }]}>
                                🏆 Earned Badges
                            </Text>
                            {badges.map((badge, index) => (
                                <GlassCard key={badge.rank} style={styles.badgeCard}>
                                    <LinearGradient
                                        colors={badge.gradient}
                                        style={styles.badgeGradient}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                    >
                                        <View style={styles.badgeContent}>
                                            <View style={styles.badgeInfo}>
                                                <Text style={styles.badgeIcon}>{badge.icon}</Text>
                                                <View>
                                                    <Text style={styles.badgeName}>{badge.name}</Text>
                                                    <Text style={styles.badgeDesc}>{badge.description}</Text>
                                                </View>
                                            </View>
                                            <TouchableOpacity
                                                style={styles.shareButton}
                                                onPress={() => handleShare(badge)}
                                            >
                                                <Text style={styles.shareButtonText}>Share 📤</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </LinearGradient>
                                </GlassCard>
                            ))}
                        </View>
                    )}

                    {/* Recent Sessions */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            📜 Recent Sessions
                        </Text>
                        {completedSessions.slice(-10).reverse().map((session, index) => (
                            <GlassCard key={index} style={styles.sessionCard}>
                                <View style={styles.sessionContent}>
                                    <View style={styles.sessionInfo}>
                                        <Text style={[styles.sessionTitle, { color: theme.text }]}>
                                            {session.sessionTitle}
                                        </Text>
                                        <Text style={[styles.sessionDate, { color: theme.muted }]}>
                                            {new Date(session.completedAt).toLocaleDateString()} •{' '}
                                            {session.durationMinutes} min
                                        </Text>
                                    </View>
                                    <TouchableOpacity
                                        style={styles.sessionShareButton}
                                        onPress={() => handleShareSession(session)}
                                    >
                                        <Text style={{ color: theme.secondary }}>📤</Text>
                                    </TouchableOpacity>
                                </View>
                            </GlassCard>
                        ))}

                        {completedSessions.length === 0 && (
                            <GlassCard style={styles.emptyCard}>
                                <Text style={[styles.emptyText, { color: theme.muted }]}>
                                    No sessions completed yet. Start your meditation journey!
                                </Text>
                            </GlassCard>
                        )}
                    </View>

                    {/* Action Buttons */}
                    <TouchableOpacity
                        style={[styles.primaryButton, { backgroundColor: theme.secondary }]}
                        onPress={() => navigation.navigate('Sessions')}
                    >
                        <Text style={styles.primaryButtonText}>Start New Session</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.secondaryButton, { borderColor: theme.secondary }]}
                        onPress={() => navigation.navigate('Chat')}
                    >
                        <Text style={[styles.secondaryButtonText, { color: theme.text }]}>
                            Chat with Guide
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.secondaryButton, { borderColor: theme.accent }]}
                        onPress={() => navigation.navigate('Feedback')}
                    >
                        <Text style={[styles.secondaryButtonText, { color: theme.text }]}>
                            📝 Send Feedback
                        </Text>
                    </TouchableOpacity>

                    <View style={{ height: 40 }} />
                </Animated.View>
            </ScrollView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        fontSize: 18,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    greeting: {
        fontSize: 14,
    },
    userName: {
        fontSize: 28,
        fontWeight: '700',
    },
    logoutButton: {
        padding: 8,
    },
    avatarContainer: {
        alignSelf: 'center',
        marginBottom: 24,
    },
    avatarGradient: {
        width: 120,
        height: 120,
        borderRadius: 60,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 4,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    avatarEmoji: {
        fontSize: 60,
    },
    rankCard: {
        marginBottom: 20,
    },
    rankHeader: {
        marginBottom: 16,
    },
    rankLabel: {
        fontSize: 12,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    rankTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    rankIcon: {
        fontSize: 32,
        marginRight: 8,
    },
    rankTitle: {
        fontSize: 32,
        fontWeight: '700',
    },
    rankDescription: {
        fontSize: 14,
    },
    progressSection: {
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.1)',
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    progressLabel: {
        fontSize: 14,
    },
    progressPercentage: {
        fontSize: 14,
        fontWeight: '700',
    },
    progressBarBg: {
        height: 8,
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 4,
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 4,
    },
    progressText: {
        fontSize: 12,
    },
    maxRankBadge: {
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.1)',
        alignItems: 'center',
    },
    maxRankText: {
        fontSize: 16,
        fontWeight: '700',
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    statCard: {
        flex: 1,
        marginHorizontal: 4,
        alignItems: 'center',
        paddingVertical: 16,
    },
    statNumber: {
        fontSize: 32,
        fontWeight: '700',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        textAlign: 'center',
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 12,
    },
    badgeCard: {
        marginBottom: 12,
        padding: 0,
        overflow: 'hidden',
    },
    badgeGradient: {
        padding: 16,
    },
    badgeContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    badgeInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    badgeIcon: {
        fontSize: 40,
        marginRight: 12,
    },
    badgeName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 2,
    },
    badgeDesc: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    shareButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    shareButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    sessionCard: {
        marginBottom: 8,
    },
    sessionContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sessionInfo: {
        flex: 1,
    },
    sessionTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    sessionDate: {
        fontSize: 12,
    },
    sessionShareButton: {
        padding: 8,
    },
    emptyCard: {
        padding: 24,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 14,
        textAlign: 'center',
    },
    primaryButton: {
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    primaryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    secondaryButton: {
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 2,
    },
    secondaryButtonText: {
        fontSize: 16,
        fontWeight: '600',
    },
});

export default DashboardScreen;
