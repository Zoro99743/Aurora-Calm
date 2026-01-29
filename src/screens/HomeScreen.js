import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Modal, Pressable, Platform } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useSession } from '../context/SessionContext';
import { useMood } from '../context/MoodContext';
import { useAchievement } from '../context/AchievementContext';
import { useSleep } from '../context/SleepContext';
import { useDownload } from '../context/DownloadContext';
import { SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Avatar from '../components/avatar/Avatar';

const { width } = Dimensions.get('window');

const QUOTES = [
    { text: "Peace comes from within. Do not seek it without.", author: "Buddha" },
    { text: "The mind is everything. What you think you become.", author: "Buddha" },
    { text: "Quiet the mind, and the soul will speak.", author: "Ma Jaya Sati Bhagavati" },
    { text: "Breath is the bridge which connects life to consciousness.", author: "Thich Nhat Hanh" },
    { text: "Nature does not hurry, yet everything is accomplished.", author: "Lao Tzu" }
];

import DailyRewardsModal from '../components/DailyRewardsModal';

const HomeScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { user, currentAvatar, isPremium } = useAuth();
    const { stats, claimDailyReward } = useSession();
    const { getMoodStats } = useMood();
    const { streak, getTotalPoints } = useAchievement();
    const { getSleepStats } = useSleep();
    const { downloads } = useDownload();

    const [quote, setQuote] = useState({ text: "", author: "" });
    const [showQuoteModal, setShowQuoteModal] = useState(true);
    const [showRewardsModal, setShowRewardsModal] = useState(false);


    const moodStats = getMoodStats(7);
    const sleepStats = getSleepStats(7);
    const totalPoints = getTotalPoints();

    useEffect(() => {
        const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        setQuote(randomQuote);
    }, []);

    const handleBeginDay = () => {
        setShowQuoteModal(false);
        // Show rewards modal as the next step
        setTimeout(() => {
            setShowRewardsModal(true);
        }, 500);
    };

    const QuickAction = ({ title, icon, route, color }) => (
        <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.colors.surface }]}
            onPress={() => navigation.navigate(route)}
        >
            <View style={[styles.actionIcon, { backgroundColor: color + '20' }]}>
                <Ionicons name={icon} size={28} color={color} />
            </View>
            <Text style={[styles.actionText, { color: theme.colors.text }]}>{title}</Text>
        </TouchableOpacity>
    );

    const FeatureCard = ({ title, subtitle, icon, route, gradient, emoji }) => (
        <TouchableOpacity
            style={[styles.featureCard, { backgroundColor: theme.colors.surface }]}
            onPress={() => navigation.navigate(route)}
        >
            <LinearGradient
                colors={gradient}
                style={styles.featureGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <Text style={styles.featureEmoji}>{emoji}</Text>
            </LinearGradient>
            <View style={styles.featureInfo}>
                <Text style={[styles.featureTitle, { color: theme.colors.text }]}>{title}</Text>
                <Text style={[styles.featureSubtitle, { color: theme.colors.gray }]}>{subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.gray} />
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Image
                            source={require('../assets/logo.jpg')}
                            style={styles.headerLogo}
                            resizeMode="contain"
                        />
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                            <Text style={[styles.greeting, { color: theme.colors.gray }]}>Good Morning,</Text>
                            {isPremium && (
                                <View style={{ backgroundColor: '#FFD700', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10 }}>
                                    <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#000' }}>PRO</Text>
                                </View>
                            )}
                        </View>
                        <Text style={[styles.username, { color: theme.colors.text }]}>{user?.displayName || 'Sanjay'}</Text>
                    </View>

                    <View style={styles.headerRight}>
                        <TouchableOpacity onPress={() => navigation.navigate('QRCode')} style={styles.iconButton}>
                            <Ionicons name="qr-code-outline" size={24} color={theme.colors.text} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                            <Avatar
                                size={40}
                                source={currentAvatar?.source}
                                skinColor={currentAvatar?.skinColor}
                                hairColor={currentAvatar?.hairColor}
                                shirtColor={currentAvatar?.shirtColor}
                            />
                        </TouchableOpacity>
                    </View>
                </View>


                {/* Daily Streak / Rewards Preview */}
                <TouchableOpacity onPress={() => navigation.navigate('Rewards')} style={[styles.streakCard, { backgroundColor: theme.colors.surface }]}>
                    <LinearGradient
                        colors={['#FFD700', '#FFA500']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.streakIcon}
                    >
                        <Ionicons name="flame" size={20} color="#FFF" />
                    </LinearGradient>
                    <View style={styles.streakInfo}>
                        <Text style={[styles.streakTitle, { color: theme.colors.text }]}>Daily Streak</Text>
                        <Text style={[styles.streakSubtitle, { color: theme.colors.gray }]}>{streak.current} Days • {totalPoints} Points</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={theme.colors.gray} />
                </TouchableOpacity>

                {/* Quick Actions */}
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Quick Start</Text>
                <View style={styles.actionsGrid}>
                    <QuickAction title="Timer" icon="timer-outline" route="Timer" color={theme.colors.primary} />
                    <QuickAction title="Yoga" icon="body-outline" route="Yoga" color={theme.colors.secondary} />
                    <QuickAction title="Sounds" icon="musical-notes-outline" route="Meditation" color={theme.colors.accent} />
                    <QuickAction title="Store" icon="cart-outline" route="Payment" color="#FF69B4" />
                </View>

                {/* New Features Section */}
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Explore Features</Text>

                <FeatureCard
                    title="Mood Tracker"
                    subtitle={`${moodStats.totalSessions} sessions logged`}
                    emoji="😌"
                    route="MoodTracker"
                    gradient={['#4ECDC4', '#44A08D']}
                />

                <FeatureCard
                    title="Achievements"
                    subtitle={`${totalPoints} points earned`}
                    emoji="🏆"
                    route="Achievements"
                    gradient={['#FFD93D', '#FFA500']}
                />

                <FeatureCard
                    title="Breathing Exercises"
                    subtitle="5 guided patterns"
                    emoji="🫁"
                    route="Breathing"
                    gradient={['#A78BFA', '#8B5CF6']}
                />

                <FeatureCard
                    title="Sleep Stories"
                    subtitle={`${sleepStats.totalSessions} nights of rest`}
                    emoji="🌙"
                    route="SleepStories"
                    gradient={['#1a1a2e', '#16213e']}
                />

                <FeatureCard
                    title="Downloads"
                    subtitle={`${downloads.length} items offline`}
                    emoji="📥"
                    route="Downloads"
                    gradient={['#FF6B6B', '#FF8E53']}
                />

                {/* Featured Session */}
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Featured for You</Text>
                <TouchableOpacity
                    style={[styles.featuredCard, { backgroundColor: theme.colors.surface }]}
                    onPress={() => navigation.navigate('Meditation')}
                >
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
                        style={styles.featuredImage}
                        resizeMode="cover"
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.featuredOverlay}
                    >
                        <View style={styles.featuredContent}>
                            <View>
                                <Text style={styles.featuredTitle}>Morning Clarity</Text>
                                <Text style={styles.featuredSubtitle}>10 min • Guided</Text>
                            </View>
                            <View style={[styles.playButton, { backgroundColor: theme.colors.primary }]}>
                                <Ionicons name="play" size={24} color="#FFF" />
                            </View>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

            </ScrollView>

            {/* Daily Quote Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={showQuoteModal}
                onRequestClose={() => setShowQuoteModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
                        <LinearGradient
                            colors={theme.colors.gradient.primary}
                            style={styles.modalHeader}
                        >
                            <Text style={styles.modalTitle}>Daily Wisdom</Text>
                        </LinearGradient>
                        <View style={styles.quoteBody}>
                            <Ionicons name="quote" size={32} color={theme.colors.primary} style={{ marginBottom: 10 }} />
                            <Text style={[styles.quoteTextModal, { color: theme.colors.text }]}>"{quote.text}"</Text>
                            <Text style={[styles.quoteAuthor, { color: theme.colors.gray }]}>- {quote.author}</Text>
                        </View>
                        <TouchableOpacity
                            style={[styles.closeButton, { backgroundColor: theme.colors.primary }]}
                            onPress={handleBeginDay}
                        >
                            <Text style={styles.closeButtonText}>Begin My Day</Text>
                        </TouchableOpacity>

                    </View>
                </View>
            </Modal>



            <DailyRewardsModal
                visible={showRewardsModal}
                onClose={() => setShowRewardsModal(false)}
                dayCount={stats.streak || 1}
                isClaimed={stats.lastRewardDate === new Date().toDateString()}
                onClaim={async () => {
                    const points = await claimDailyReward();
                    if (points) {
                        alert(`+${points} Points Claimed!`);
                    }
                    setShowRewardsModal(false);
                }}
            />

        </ScreenWrapper>

    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: SIZES.padding,
        paddingBottom: 100,
        width: '100%',
        maxWidth: 600,
        alignSelf: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SIZES.large,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    headerLogo: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginBottom: 10,
    },
    greeting: {
        fontSize: SIZES.medium,
    },
    username: {
        fontSize: SIZES.extraLarge,
        fontWeight: 'bold',
    },
    iconButton: {
        padding: 8,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#FFF',
        fontSize: SIZES.medium,
        fontWeight: 'bold',
    },
    streakCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.large,
        elevation: 2,
    },
    streakIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SIZES.medium,
    },
    streakInfo: {
        flex: 1,
    },
    streakTitle: {
        fontWeight: 'bold',
        fontSize: SIZES.medium,
    },
    streakSubtitle: {
        fontSize: SIZES.small,
    },
    sectionTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        marginBottom: SIZES.medium,
    },
    actionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: SIZES.large,
    },
    actionCard: {
        width: '48%',
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        alignItems: 'center',
        marginBottom: SIZES.medium,
        elevation: 2,
    },
    actionIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SIZES.small,
    },
    actionText: {
        fontWeight: '600',
        fontSize: SIZES.medium,
    },
    featuredCard: {
        borderRadius: SIZES.radius,
        overflow: 'hidden',
        marginBottom: SIZES.large,
        elevation: 3,
        height: 200,
    },
    featuredImage: {
        width: '100%',
        height: '100%',
    },
    featuredOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '50%',
        justifyContent: 'flex-end',
        padding: SIZES.medium,
    },
    featuredContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    featuredTitle: {
        color: '#FFF',
        fontSize: SIZES.large,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    featuredSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: SIZES.small,
    },
    playButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        width: '100%',
        maxWidth: 400,
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 10,
    },
    modalHeader: {
        padding: 20,
        alignItems: 'center',
    },
    modalTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    quoteBody: {
        padding: 30,
        alignItems: 'center',
    },
    quoteTextModal: {
        fontSize: 18,
        fontStyle: 'italic',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 22,
    },
    quoteAuthor: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    closeButton: {
        padding: 15,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 20,
        marginTop: 0,
        borderRadius: 12,
    },
    closeButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    qrTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
    },
    qrSection: {
        alignItems: 'center',
        marginBottom: 20,
    },
    qrPlaceholder: {
        width: 150,
        height: 150,
        borderWidth: 2,
        borderColor: '#333',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    qrLabel: {
        fontSize: 14,
    },
    featureCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 12,
        marginBottom: 12,
        elevation: 2,
    },
    featureGradient: {
        width: 50,
        height: 50,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    featureEmoji: {
        fontSize: 24,
    },
    featureInfo: {
        flex: 1,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    featureSubtitle: {
        fontSize: 13,
    },
});

export default HomeScreen;
