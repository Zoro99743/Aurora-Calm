import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    TextInput,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useMood } from '../context/MoodContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ScreenWrapper from '../components/ScreenWrapper';
import { SIZES } from '../constants/theme';

const { width } = Dimensions.get('window');

const MoodTrackerScreen = ({ navigation }) => {
    const { moodTypes, logMood, getMoodStats, getRecommendation, moodHistory } = useMood();
    const { theme } = useTheme();
    const { isPremium } = useAuth();
    const [selectedMood, setSelectedMood] = useState(null);
    const [notes, setNotes] = useState('');
    const [showStats, setShowStats] = useState(false);

    const stats = getMoodStats(7);
    const recommendation = getRecommendation();

    const handleLogMood = async () => {
        if (selectedMood) {
            await logMood(selectedMood, 'meditation', notes);
            setSelectedMood(null);
            setNotes('');
            setShowStats(true);
        }
    };

    const handleUnlockPremium = () => {
        navigation.navigate('Payment');
    };

    const getTrendIcon = () => {
        if (stats.trend === 'improving') return '📈';
        if (stats.trend === 'declining') return '📉';
        return '➡️';
    };

    const getAverageMoodEmoji = () => {
        if (stats.average >= 5) return '🥰';
        if (stats.average >= 4) return '😌';
        if (stats.average >= 3) return '😐';
        if (stats.average >= 2) return '😫';
        return '😰';
    };

    return (
        <ScreenWrapper showBackButton={false}>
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
                        <Ionicons name="chevron-back" size={28} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        Mood Tracker
                    </Text>
                    <TouchableOpacity
                        onPress={() => setShowStats(!showStats)}
                        style={styles.statsButton}
                    >
                        <LinearGradient
                            colors={showStats ? [theme.colors.primary, theme.colors.secondary] : ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
                            style={styles.statsButtonGradient}
                        >
                            <Ionicons
                                name={showStats ? 'add' : 'stats-chart'}
                                size={22}
                                color={showStats ? '#FFF' : theme.colors.text}
                            />
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                <ScrollView
                    style={styles.content}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {!showStats ? (
                        <>
                            {/* Mood Selection */}
                            <View style={styles.section}>
                                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                    How are you feeling?
                                </Text>

                                <View style={styles.moodGrid}>
                                    {Object.entries(moodTypes).map(([key, mood]) => (
                                        <TouchableOpacity
                                            key={key}
                                            style={[
                                                styles.moodCard,
                                                {
                                                    backgroundColor:
                                                        selectedMood === key
                                                            ? mood.color + '20'
                                                            : 'rgba(255,255,255,0.03)',
                                                    borderColor:
                                                        selectedMood === key
                                                            ? mood.color
                                                            : 'rgba(255,255,255,0.05)',
                                                    transform: [{ scale: selectedMood === key ? 1.05 : 1 }]
                                                },
                                            ]}
                                            onPress={() => setSelectedMood(key)}
                                            activeOpacity={0.8}
                                        >
                                            <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                                            <Text
                                                style={[
                                                    styles.moodLabel,
                                                    { color: selectedMood === key ? mood.color : theme.colors.text },
                                                ]}
                                            >
                                                {mood.label}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            {/* Notes */}
                            {selectedMood && (
                                <View style={styles.section}>
                                    <View style={styles.notesContainer}>
                                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                            Add a note
                                        </Text>
                                        <TextInput
                                            style={[
                                                styles.notesInput,
                                                {
                                                    backgroundColor: 'rgba(255,255,255,0.05)',
                                                    color: theme.colors.text,
                                                    borderColor: 'rgba(255,255,255,0.1)',
                                                },
                                            ]}
                                            placeholder="What's on your mind?"
                                            placeholderTextColor={theme.colors.gray}
                                            value={notes}
                                            onChangeText={setNotes}
                                            multiline
                                            numberOfLines={4}
                                        />
                                    </View>

                                    <TouchableOpacity
                                        onPress={handleLogMood}
                                        activeOpacity={0.9}
                                    >
                                        <LinearGradient
                                            colors={[theme.colors.primary, theme.colors.secondary]}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            style={styles.logButton}
                                        >
                                            <Text style={styles.logButtonText}>Log Mood</Text>
                                        </LinearGradient>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </>
                    ) : (
                        <>
                            {/* Statistics View */}
                            <View style={styles.section}>
                                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                    Check-in Summary
                                </Text>

                                <View style={styles.statsRow}>
                                    <View style={[styles.statCardShort, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
                                        <Text style={styles.statEmoji}>{getAverageMoodEmoji()}</Text>
                                        <Text style={[styles.statLabel, { color: theme.colors.gray }]}>Avg Mood</Text>
                                        <Text style={[styles.statValue, { color: theme.colors.text }]}>
                                            {stats.average.toFixed(1)} <Text style={{ fontSize: 14, color: theme.colors.gray }}>/ 6</Text>
                                        </Text>
                                    </View>
                                    <View style={[styles.statCardShort, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
                                        <Text style={styles.statEmoji}>{getTrendIcon()}</Text>
                                        <Text style={[styles.statLabel, { color: theme.colors.gray }]}>Trend</Text>
                                        <Text style={[styles.statValue, { color: theme.colors.text }]}>
                                            {stats.trend.charAt(0).toUpperCase() + stats.trend.slice(1)}
                                        </Text>
                                    </View>
                                </View>

                                {/* Detailed Analytics (Premium Locked) */}
                                <View style={styles.premiumSectionContainer}>
                                    <View style={{ opacity: isPremium ? 1 : 0.3 }}>
                                        <Text style={[styles.sectionTitle, { color: theme.colors.text, marginTop: 10 }]}>
                                            Detailed Analysis
                                        </Text>

                                        {/* Mood Distribution */}
                                        <View style={[styles.detailedStatsCard, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
                                            <Text style={[styles.cardHeader, { color: theme.colors.text }]}>Distribution</Text>
                                            {Object.entries(stats.distribution).map(([moodKey, count]) => {
                                                const mood = moodTypes[moodKey];
                                                const percentage = count > 0 ? (count / stats.totalSessions) * 100 : 0;
                                                return (
                                                    <View key={moodKey} style={styles.distributionItem}>
                                                        <Text style={styles.distributionEmoji}>{mood.emoji}</Text>
                                                        <View style={styles.distributionBarContainer}>
                                                            <View
                                                                style={[
                                                                    styles.distributionBarFill,
                                                                    {
                                                                        width: `${percentage}%`,
                                                                        backgroundColor: mood.color,
                                                                    },
                                                                ]}
                                                            />
                                                        </View>
                                                        <Text style={[styles.distributionPercent, { color: theme.colors.text }]}>
                                                            {percentage.toFixed(0)}%
                                                        </Text>
                                                    </View>
                                                );
                                            })}
                                        </View>

                                        {/* Recommendation */}
                                        <View style={[styles.detailedStatsCard, { backgroundColor: 'rgba(255,255,255,0.05)', marginTop: 15 }]}>
                                            <View style={styles.recommendationHeader}>
                                                <Ionicons name="sparkles" size={20} color={theme.colors.primary} />
                                                <Text style={[styles.cardHeader, { color: theme.colors.text, marginLeft: 8 }]}>AI Insights</Text>
                                            </View>
                                            <Text style={[styles.recText, { color: theme.colors.gray }]}>{recommendation.description}</Text>
                                            <View style={styles.tagsContainer}>
                                                {recommendation.suggestedSessions.map((s, i) => (
                                                    <View key={i} style={[styles.tag, { backgroundColor: theme.colors.primary + '20' }]}>
                                                        <Text style={[styles.tagText, { color: theme.colors.primary }]}>{s}</Text>
                                                    </View>
                                                ))}
                                            </View>
                                        </View>
                                    </View>

                                    {/* Premium Lock Overlay */}
                                    {!isPremium && (
                                        <View style={styles.lockOverlay}>
                                            <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
                                            <View style={styles.lockContent}>
                                                <View style={styles.lockIconCircle}>
                                                    <Ionicons name="lock-closed" size={30} color="#FFD700" />
                                                </View>
                                                <Text style={styles.lockTitle}>Premium Insights</Text>
                                                <Text style={styles.lockDesc}>Unlock detailed mood analysis and AI recommendations.</Text>
                                                <TouchableOpacity
                                                    onPress={handleUnlockPremium}
                                                    style={styles.unlockButton}
                                                >
                                                    <LinearGradient
                                                        colors={['#FFD700', '#FFA500']}
                                                        start={{ x: 0, y: 0 }}
                                                        end={{ x: 1, y: 0 }}
                                                        style={styles.unlockGradient}
                                                    >
                                                        <Text style={styles.unlockText}>Unlock Now</Text>
                                                    </LinearGradient>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                    )}
                                </View>

                                {/* Recent History (Always Visible) */}
                                <Text style={[styles.sectionTitle, { color: theme.colors.text, marginTop: 30 }]}>
                                    Recent History
                                </Text>
                                {moodHistory.slice(0, 5).map((entry) => {
                                    const mood = moodTypes[entry.type];
                                    const date = new Date(entry.timestamp);
                                    return (
                                        <View
                                            key={entry.id}
                                            style={[
                                                styles.historyItem,
                                                { backgroundColor: 'rgba(255,255,255,0.05)' },
                                            ]}
                                        >
                                            <Text style={styles.historyEmoji}>{mood.emoji}</Text>
                                            <View style={styles.historyContent}>
                                                <Text style={[styles.historyMood, { color: theme.colors.text }]}>
                                                    {mood.label}
                                                </Text>
                                                <Text style={[styles.historyDate, { color: theme.colors.gray }]}>
                                                    {date.toLocaleDateString()} • {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </Text>
                                            </View>
                                        </View>
                                    );
                                })}
                            </View>
                        </>
                    )}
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
        paddingHorizontal: SIZES.padding,
        paddingTop: 60,
        paddingBottom: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    statsButton: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    statsButtonGradient: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        padding: SIZES.padding,
        paddingBottom: 40,
    },
    section: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    moodGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    moodCard: {
        width: (width - SIZES.padding * 2 - 20) / 3,
        aspectRatio: 0.9,
        borderRadius: 24,
        padding: 15,
        marginBottom: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
    },
    moodEmoji: {
        fontSize: 36,
        marginBottom: 8,
    },
    moodLabel: {
        fontSize: 12,
        fontWeight: '600',
        textAlign: 'center',
    },
    notesContainer: {
        marginBottom: 20,
    },
    notesInput: {
        borderRadius: 16,
        padding: 15,
        fontSize: 16,
        minHeight: 120,
        textAlignVertical: 'top',
        borderWidth: 1,
    },
    logButton: {
        borderRadius: 16,
        padding: 18,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    logButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 15,
        marginBottom: 20,
    },
    statCardShort: {
        flex: 1,
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    statEmoji: {
        fontSize: 32,
        marginBottom: 8,
    },
    statLabel: {
        fontSize: 12,
        marginBottom: 4,
        fontWeight: '500',
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    premiumSectionContainer: {
        borderRadius: 24,
        overflow: 'hidden',
        position: 'relative',
    },
    detailedStatsCard: {
        borderRadius: 20,
        padding: 20,
    },
    cardHeader: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    distributionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    distributionEmoji: {
        fontSize: 18,
        width: 30,
    },
    distributionBarContainer: {
        flex: 1,
        height: 8,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 4,
        marginHorizontal: 10,
        overflow: 'hidden',
    },
    distributionBarFill: {
        height: '100%',
        borderRadius: 4,
    },
    distributionPercent: {
        fontSize: 12,
        width: 35,
        textAlign: 'right',
        fontWeight: '600',
    },
    recommendationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    recText: {
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 15,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    tag: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    tagText: {
        fontSize: 11,
        fontWeight: 'bold',
    },
    lockOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    lockContent: {
        alignItems: 'center',
        padding: 20,
        width: '80%',
    },
    lockIconCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255, 215, 0, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.5)',
    },
    lockTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    lockDesc: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 20,
    },
    unlockButton: {
        width: '100%',
        borderRadius: 14,
        overflow: 'hidden',
    },
    unlockGradient: {
        paddingVertical: 14,
        alignItems: 'center',
    },
    unlockText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 16,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 16,
        marginBottom: 10,
    },
    historyEmoji: {
        fontSize: 24,
        marginRight: 15,
    },
    historyContent: {
        flex: 1,
    },
    historyMood: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    historyDate: {
        fontSize: 12,
    },
});

export default MoodTrackerScreen;
