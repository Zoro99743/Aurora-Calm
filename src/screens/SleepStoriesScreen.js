import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useSleep } from '../context/SleepContext';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';
import ScreenWrapper from '../components/ScreenWrapper';

const { width } = Dimensions.get('window');

const SleepStoriesScreen = ({ navigation }) => {
    const {
        sleepStories,
        ambientSounds,
        favorites,
        bedtimeMode,
        toggleFavorite,
        logSleepSession,
        getSleepStats,
        getRecommendedStory,
        setBedtimeMode,
    } = useSleep();
    const { theme } = useTheme();
    const { isPremium, togglePremium } = useUser();
    const [selectedStory, setSelectedStory] = useState(null);
    const [selectedAmbient, setSelectedAmbient] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showStats, setShowStats] = useState(false);
    const [showPremiumModal, setShowPremiumModal] = useState(false);

    const stats = getSleepStats(7);
    const recommended = getRecommendedStory();

    const handlePlayStory = (story) => {
        if (story.isPremium && !isPremium) {
            setShowPremiumModal(true);
            return;
        }
        setSelectedStory(story);
        setIsPlaying(true);
        // Simulate playing
        setTimeout(() => {
            logSleepSession(story.id, story.duration);
        }, 1000);
    };

    const handleAmbientSelect = (sound) => {
        if (sound.isPremium && !isPremium) {
            setShowPremiumModal(true);
            return;
        }
        setSelectedAmbient(selectedAmbient === sound.id ? null : sound.id);
    };

    const handleStopStory = () => {
        setIsPlaying(false);
        setSelectedStory(null);
    };

    const categories = [...new Set(sleepStories.map((s) => s.category))];

    return (
        <ScreenWrapper showBackButton={false}>
            <LinearGradient
                colors={
                    bedtimeMode
                        ? ['#1a1a2e', '#16213e', '#0f3460']
                        : [theme.colors.background, theme.colors.surface]
                }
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
                        Sleep Stories
                    </Text>
                    <TouchableOpacity
                        onPress={() => setBedtimeMode(!bedtimeMode)}
                        style={styles.modeButton}
                    >
                        <Ionicons
                            name={bedtimeMode ? 'moon' : 'moon-outline'}
                            size={24}
                            color={bedtimeMode ? '#FFD93D' : theme.colors.text}
                        />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    style={styles.content}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {/* Bedtime Mode Banner */}
                    {bedtimeMode && (
                        <View style={styles.bedtimeBanner}>
                            <Ionicons name="moon" size={24} color="#FFD93D" />
                            <Text style={styles.bedtimeText}>
                                Bedtime mode active - Reduced brightness & blue light
                            </Text>
                        </View>
                    )}

                    {/* Stats Card */}
                    <TouchableOpacity
                        style={[
                            styles.statsCard,
                            { backgroundColor: theme.colors.surface + '80' },
                        ]}
                        onPress={() => setShowStats(true)}
                    >
                        <View style={styles.statItem}>
                            <Text style={[styles.statValue, { color: theme.colors.primary }]}>
                                {stats.totalSessions}
                            </Text>
                            <Text style={[styles.statLabel, { color: theme.colors.text }]}>
                                Sessions
                            </Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={[styles.statValue, { color: theme.colors.primary }]}>
                                {stats.averagePerNight}m
                            </Text>
                            <Text style={[styles.statLabel, { color: theme.colors.text }]}>
                                Avg/Night
                            </Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={[styles.statValue, { color: theme.colors.primary }]}>
                                {Math.floor(stats.totalMinutes / 60)}h
                            </Text>
                            <Text style={[styles.statLabel, { color: theme.colors.text }]}>
                                Total
                            </Text>
                        </View>
                    </TouchableOpacity>

                    {/* Recommended Story */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                            Recommended for You
                        </Text>
                        <TouchableOpacity
                            style={[
                                styles.recommendedCard,
                                { backgroundColor: theme.colors.primary + '30' },
                            ]}
                            onPress={() => handlePlayStory(recommended)}
                        >
                            <View style={styles.recommendedContent}>
                                <Text style={styles.recommendedEmoji}>{recommended.thumbnail}</Text>
                                <View style={styles.recommendedInfo}>
                                    <Text
                                        style={[
                                            styles.recommendedTitle,
                                            { color: theme.colors.text },
                                        ]}
                                    >
                                        {recommended.title}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.recommendedDescription,
                                            { color: theme.colors.text + 'CC' },
                                        ]}
                                    >
                                        {recommended.description}
                                    </Text>
                                    <View style={styles.recommendedMeta}>
                                        <Ionicons
                                            name="time-outline"
                                            size={14}
                                            color={theme.colors.text}
                                        />
                                        <Text
                                            style={[
                                                styles.recommendedMetaText,
                                                { color: theme.colors.text },
                                            ]}
                                        >
                                            {recommended.duration} min
                                        </Text>
                                        <Ionicons
                                            name="mic-outline"
                                            size={14}
                                            color={theme.colors.text}
                                            style={{ marginLeft: 12 }}
                                        />
                                        <Text
                                            style={[
                                                styles.recommendedMetaText,
                                                { color: theme.colors.text },
                                            ]}
                                        >
                                            {recommended.narrator}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                            <Ionicons
                                name="play-circle"
                                size={48}
                                color={theme.colors.primary}
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Ambient Sounds */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                            Ambient Sounds
                        </Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.ambientScroll}
                        >
                            {ambientSounds.map((sound) => (
                                <TouchableOpacity
                                    key={sound.id}
                                    style={[
                                        styles.ambientCard,
                                        {
                                            backgroundColor:
                                                selectedAmbient === sound.id
                                                    ? theme.colors.primary + '40'
                                                    : theme.colors.surface + '80',
                                            borderColor:
                                                selectedAmbient === sound.id
                                                    ? theme.colors.primary
                                                    : 'transparent',
                                        },
                                    ]}
                                    onPress={() => handleAmbientSelect(sound)}
                                >
                                    <Text style={styles.ambientIcon}>{sound.icon}</Text>
                                    <Text style={[styles.ambientName, { color: theme.colors.text }]}>
                                        {sound.name}
                                    </Text>
                                    {sound.isPremium && !isPremium && (
                                        <View style={styles.lockOverlay}>
                                            <Ionicons name="lock-closed" size={20} color={theme.colors.text} />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>

                    {/* Stories by Category */}
                    {categories.map((category) => {
                        const categoryStories = sleepStories.filter((s) => s.category === category);
                        return (
                            <View key={category} style={styles.section}>
                                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                    {category.charAt(0).toUpperCase() + category.slice(1)}
                                </Text>
                                {categoryStories.map((story) => (
                                    <TouchableOpacity
                                        key={story.id}
                                        style={[
                                            styles.storyCard,
                                            { backgroundColor: theme.colors.surface + '80' },
                                        ]}
                                        onPress={() => handlePlayStory(story)}
                                    >
                                        <Text style={styles.storyEmoji}>{story.thumbnail}</Text>
                                        <View style={styles.storyInfo}>
                                            <Text
                                                style={[
                                                    styles.storyTitle,
                                                    { color: theme.colors.text },
                                                ]}
                                            >
                                                {story.title}
                                            </Text>
                                            <Text
                                                style={[
                                                    styles.storyDescription,
                                                    { color: theme.colors.text + 'CC' },
                                                ]}
                                            >
                                                {story.description}
                                            </Text>
                                            <View style={styles.storyMeta}>
                                                <Ionicons
                                                    name="time-outline"
                                                    size={12}
                                                    color={theme.colors.text}
                                                />
                                                <Text
                                                    style={[
                                                        styles.storyMetaText,
                                                        { color: theme.colors.text },
                                                    ]}
                                                >
                                                    {story.duration} min
                                                </Text>
                                                <Ionicons
                                                    name="mic-outline"
                                                    size={12}
                                                    color={theme.colors.text}
                                                    style={{ marginLeft: 8 }}
                                                />
                                                <Text
                                                    style={[
                                                        styles.storyMetaText,
                                                        { color: theme.colors.text },
                                                    ]}
                                                >
                                                    {story.narrator}
                                                </Text>
                                            </View>
                                        </View>
                                        {story.isPremium && !isPremium && (
                                            <View style={styles.storyLockOverlay}>
                                                <Ionicons name="lock-closed" size={24} color={theme.colors.text} />
                                            </View>
                                        )}
                                        <TouchableOpacity
                                            onPress={(e) => {
                                                e.stopPropagation();
                                                toggleFavorite(story.id);
                                            }}
                                            style={styles.favoriteButton}
                                        >
                                            <Ionicons
                                                name={
                                                    favorites.includes(story.id)
                                                        ? 'heart'
                                                        : 'heart-outline'
                                                }
                                                size={24}
                                                color={
                                                    favorites.includes(story.id)
                                                        ? '#FF6B6B'
                                                        : theme.colors.text
                                                }
                                            />
                                        </TouchableOpacity>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        );
                    })}
                </ScrollView>

                {/* Playing Modal */}
                <Modal visible={isPlaying} animationType="slide" transparent>
                    <BlurView intensity={80} style={styles.modalContainer}>
                        <View
                            style={[
                                styles.playerCard,
                                { backgroundColor: theme.colors.surface },
                            ]}
                        >
                            <Text style={styles.playerEmoji}>{selectedStory?.thumbnail}</Text>
                            <Text style={[styles.playerTitle, { color: theme.colors.text }]}>
                                {selectedStory?.title}
                            </Text>
                            <Text
                                style={[
                                    styles.playerNarrator,
                                    { color: theme.colors.text + 'CC' },
                                ]}
                            >
                                Narrated by {selectedStory?.narrator}
                            </Text>

                            <View style={styles.playerControls}>
                                <TouchableOpacity style={styles.controlButton}>
                                    <Ionicons
                                        name="play-skip-back"
                                        size={32}
                                        color={theme.colors.text}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[
                                        styles.playButton,
                                        { backgroundColor: theme.colors.primary },
                                    ]}
                                >
                                    <Ionicons name="pause" size={40} color="#FFF" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.controlButton}>
                                    <Ionicons
                                        name="play-skip-forward"
                                        size={32}
                                        color={theme.colors.text}
                                    />
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                style={[
                                    styles.closePlayerButton,
                                    { backgroundColor: theme.colors.surface + '80' },
                                ]}
                                onPress={handleStopStory}
                            >
                                <Text style={[styles.closePlayerText, { color: theme.colors.text }]}>
                                    Close
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </BlurView>
                </Modal>
                {/* Premium Modal */}
                <Modal
                    visible={showPremiumModal}
                    animationType="slide"
                    transparent
                    onRequestClose={() => setShowPremiumModal(false)}
                >
                    <BlurView intensity={90} style={styles.modalContainer}>
                        <View style={[styles.premiumCard, { backgroundColor: theme.colors.surface }]}>
                            <LinearGradient
                                colors={['#FFD700', '#FFA500']}
                                style={styles.premiumIconContainer}
                            >
                                <Ionicons name="star" size={40} color="#FFF" />
                            </LinearGradient>

                            <Text style={[styles.premiumTitle, { color: theme.colors.text }]}>
                                Unlock Premium
                            </Text>

                            <Text style={[styles.premiumDescription, { color: theme.colors.text + 'CC' }]}>
                                Get unlimited access to all sleep stories, meditations, and ambient sounds.
                            </Text>

                            <View style={styles.premiumFeatures}>
                                <View style={styles.featureRow}>
                                    <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                                    <Text style={[styles.featureText, { color: theme.colors.text }]}>Unlocks all sleep stories</Text>
                                </View>
                                <View style={styles.featureRow}>
                                    <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                                    <Text style={[styles.featureText, { color: theme.colors.text }]}>Premium ambient sounds</Text>
                                </View>
                                <View style={styles.featureRow}>
                                    <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                                    <Text style={[styles.featureText, { color: theme.colors.text }]}>Exclusive meditations</Text>
                                </View>
                            </View>

                            <TouchableOpacity
                                style={[styles.subscribeButton, { backgroundColor: theme.colors.primary }]}
                                onPress={async () => {
                                    await togglePremium();
                                    setShowPremiumModal(false);
                                }}
                            >
                                <Text style={styles.subscribeButtonText}>Start Free Trial</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.closePremiumButton}
                                onPress={() => setShowPremiumModal(false)}
                            >
                                <Text style={[styles.closePremiumText, { color: theme.colors.text }]}>
                                    Maybe later
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </BlurView>
                </Modal>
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
    modeButton: {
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
    bedtimeBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 217, 61, 0.2)',
        padding: 15,
        borderRadius: 12,
        marginBottom: 20,
    },
    bedtimeText: {
        color: '#FFD93D',
        fontSize: 14,
        marginLeft: 10,
        flex: 1,
    },
    statsCard: {
        flexDirection: 'row',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
    },
    statDivider: {
        width: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginHorizontal: 10,
    },
    section: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 15,
    },
    recommendedCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderRadius: 16,
    },
    recommendedContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    recommendedEmoji: {
        fontSize: 48,
        marginRight: 15,
    },
    recommendedInfo: {
        flex: 1,
    },
    recommendedTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 4,
    },
    recommendedDescription: {
        fontSize: 14,
        marginBottom: 8,
    },
    recommendedMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    recommendedMetaText: {
        fontSize: 12,
        marginLeft: 4,
    },
    ambientScroll: {
        marginHorizontal: -20,
        paddingHorizontal: 20,
    },
    ambientCard: {
        width: 100,
        height: 100,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        borderWidth: 2,
    },
    ambientIcon: {
        fontSize: 32,
        marginBottom: 8,
    },
    ambientName: {
        fontSize: 12,
        textAlign: 'center',
    },
    storyCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 12,
        marginBottom: 12,
    },
    storyEmoji: {
        fontSize: 40,
        marginRight: 15,
    },
    storyInfo: {
        flex: 1,
    },
    storyTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    storyDescription: {
        fontSize: 13,
        marginBottom: 6,
    },
    storyMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    storyMetaText: {
        fontSize: 11,
        marginLeft: 4,
    },
    favoriteButton: {
        padding: 8,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    playerCard: {
        width: width - 40,
        borderRadius: 24,
        padding: 30,
        alignItems: 'center',
    },
    playerEmoji: {
        fontSize: 80,
        marginBottom: 20,
    },
    playerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 8,
    },
    playerNarrator: {
        fontSize: 16,
        marginBottom: 30,
    },
    playerControls: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    controlButton: {
        padding: 15,
    },
    playButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 20,
    },
    closePlayerButton: {
        width: '100%',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    closePlayerText: {
        fontSize: 16,
        fontWeight: '600',
    },
    lockOverlay: {
        position: 'absolute',
        top: 5,
        right: 5,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 12,
        padding: 4,
    },
    storyLockOverlay: {
        marginRight: 10,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 8,
        borderRadius: 20,
    },
    premiumCard: {
        width: width - 60,
        borderRadius: 24,
        padding: 30,
        alignItems: 'center',
        elevation: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    premiumIconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    premiumTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    premiumDescription: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 22,
    },
    premiumFeatures: {
        width: '100%',
        marginBottom: 30,
    },
    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    featureText: {
        fontSize: 14,
        marginLeft: 10,
    },
    subscribeButton: {
        width: '100%',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 12,
    },
    subscribeButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    closePremiumButton: {
        padding: 10,
    },
    closePremiumText: {
        fontSize: 14,
        fontWeight: '500',
    },
});

export default SleepStoriesScreen;
