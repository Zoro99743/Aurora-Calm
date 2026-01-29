import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Platform, ActivityIndicator } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { useSession } from '../context/SessionContext';
import { SIZES, COLORS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useVideoPlayer, VideoView } from 'expo-video';
import { LinearGradient } from 'expo-linear-gradient';
import MotionDetectionService from '../services/MotionDetectionService';

const AsanaDetailScreen = ({ route, navigation }) => {
    const { theme } = useTheme();
    const { asana } = route.params;
    const { addSession } = useSession();
    const [isPlayingAudio, setIsPlayingAudio] = useState(false);
    const [isSessionActive, setIsSessionActive] = useState(false);
    const [motionState, setMotionState] = useState('STILL');
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const startTimeRef = useRef(null);

    const player = useVideoPlayer(asana.videoUrl, player => {
        player.loop = true;
        player.play();
    });

    useEffect(() => {
        const subscription = player.addListener('statusChange', (status) => {
            if (status.status === 'readyToPlay') {
                setIsLoading(false);
            }
            if (status.status === 'error') {
                setIsLoading(false);
                setHasError(true);
            }
        });
        return () => subscription.remove();
    }, [player]);

    const toggleAudio = async () => {
        setIsPlayingAudio(!isPlayingAudio);
        // Placeholder for real audio logic if needed later
    };

    const handleToggleSession = async () => {
        if (!isSessionActive) {
            // Start Session
            setIsSessionActive(true);
            startTimeRef.current = Date.now();
        } else {
            // Stop Session
            setIsSessionActive(false);
            if (startTimeRef.current) {
                const durationSec = (Date.now() - startTimeRef.current) / 1000;
                if (durationSec > 10) { // Log if > 10 seconds
                    const minutes = Math.ceil(durationSec / 60);
                    await addSession(minutes, 'Yoga');
                    alert(`Namaste! Session logged: ${minutes} min. +${minutes * 10 + 20} Points`);
                }
                startTimeRef.current = null;
            }
        }
    };

    React.useEffect(() => {
        if (isSessionActive) {
            MotionDetectionService.start('yoga', (state) => {
                setMotionState(state);
            });
        } else {
            MotionDetectionService.stop();
        }
        return () => MotionDetectionService.stop();
    }, [isSessionActive]);

    return (
        <ScreenWrapper style={styles.container} showBackButton={false}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header / Video Area */}
                <View style={[styles.mediaContainer, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.shadow.shadowColor }]}>
                    {asana.videoUrl && !hasError ? (
                        <View style={{ width: '100%', height: '100%' }}>
                            <VideoView
                                player={player}
                                style={styles.video}
                                contentFit="contain"
                                allowsFullscreen
                                allowsPictureInPicture
                            />
                            {isLoading && (
                                <View style={[StyleSheet.absoluteFill, styles.loadingOverlay]}>
                                    <ActivityIndicator size="large" color={theme.colors.primary} />
                                    <Text style={[styles.loadingText, { color: theme.colors.text }]}>Loading session...</Text>
                                </View>
                            )}
                        </View>
                    ) : (
                        <LinearGradient
                            colors={theme.dark ? ['#2C3E50', '#000000'] : ['#E0EAFC', '#CFDEF3']}
                            style={styles.placeholderContainer}
                        >
                            <View style={[styles.iconCircle, { backgroundColor: theme.colors.surface }]}>
                                <Ionicons name={asana.image} size={60} color={theme.colors.primary} />
                            </View>
                            <Text style={[styles.placeholderText, { color: theme.colors.text }]}>
                                {hasError ? "Video Unavailable" : "Video Coming Soon"}
                            </Text>
                            <Text style={[styles.placeholderSubText, { color: theme.colors.gray }]}>
                                {hasError ? "We couldn't load this session." : "We are filming this session for you."}
                            </Text>
                        </LinearGradient>
                    )}

                    <TouchableOpacity
                        style={[styles.backButton, { backgroundColor: theme.colors.surface }]}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="chevron-back" size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <View style={styles.headerRow}>
                        <View style={{ flex: 1 }}>
                            <Text style={[styles.title, { color: theme.colors.text }]}>{asana.name}</Text>
                            <View style={styles.tagsRow}>
                                <View style={[styles.badge, { backgroundColor: theme.colors.primary + '15' }]}>
                                    <Text style={[styles.badgeText, { color: theme.colors.primary }]}>{asana.level}</Text>
                                </View>
                                <View style={[styles.badge, { backgroundColor: theme.colors.accent + '15' }]}>
                                    <Text style={[styles.badgeText, { color: theme.colors.accent }]}>50 Cal</Text>
                                </View>
                            </View>
                        </View>

                        {asana.audioUrl && (
                            <TouchableOpacity
                                style={[styles.audioButton, { backgroundColor: isPlayingAudio ? theme.colors.primary : theme.colors.surface, borderColor: theme.colors.primary }]}
                                onPress={toggleAudio}
                            >
                                <Ionicons name={isPlayingAudio ? "pause" : "headset"} size={20} color={isPlayingAudio ? '#FFF' : theme.colors.primary} />
                            </TouchableOpacity>
                        )}
                    </View>

                    <View style={[styles.infoCard, { backgroundColor: theme.colors.surface }]}>
                        <View style={styles.infoItem}>
                            <Ionicons name="time" size={24} color={theme.colors.primary} />
                            <Text style={[styles.infoValue, { color: theme.colors.text }]}>{asana.duration}</Text>
                            <Text style={[styles.infoLabel, { color: theme.colors.gray }]}>Duration</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.infoItem}>
                            <Ionicons name="flame" size={24} color={theme.colors.accent} />
                            <Text style={[styles.infoValue, { color: theme.colors.text }]}>Medium</Text>
                            <Text style={[styles.infoLabel, { color: theme.colors.gray }]}>Intensity</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.infoItem}>
                            <Ionicons name="body" size={24} color={theme.colors.secondary} />
                            <Text style={[styles.infoValue, { color: theme.colors.text }]}>Flexibility</Text>
                            <Text style={[styles.infoLabel, { color: theme.colors.gray }]}>Focus</Text>
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Description</Text>
                        <Text style={[styles.description, { color: theme.colors.text }]}>
                            {asana.description}
                        </Text>
                    </View>

                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Benefits</Text>
                        <View style={styles.benefitsContainer}>
                            {(asana.benefits || []).map((benefit, index) => (
                                <View key={index} style={[styles.benefitChip, { backgroundColor: theme.colors.success + '15', borderColor: theme.colors.success + '30' }]}>
                                    <Ionicons name="checkmark-circle" size={16} color={theme.colors.success} />
                                    <Text style={[styles.benefitText, { color: theme.colors.text }]}>{benefit}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>How to Perform</Text>
                        {(asana.steps || []).map((step, index) => (
                            <View key={index} style={styles.stepItem}>
                                <View style={styles.stepIndicator}>
                                    <View style={[styles.stepLine, { backgroundColor: theme.colors.gray + '40' }]} />
                                    <View style={[styles.stepNumber, { backgroundColor: theme.colors.primary, borderColor: theme.colors.surface }]}>
                                        <Text style={styles.stepNumberText}>{index + 1}</Text>
                                    </View>
                                </View>
                                <View style={[styles.stepContent, { backgroundColor: theme.colors.surface }]}>
                                    <Text style={[styles.stepText, { color: theme.colors.text }]}>{step}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>

            <View style={[styles.footer, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.glass.border }]}>
                {isSessionActive && (
                    <View style={styles.statusBanner}>
                        <Ionicons
                            name={motionState === 'SMOOTH_MOVEMENT' ? "pulse" : motionState === 'STILL' ? "pause-circle" : "warning"}
                            size={18}
                            color={motionState === 'SMOOTH_MOVEMENT' ? theme.colors.success : theme.colors.gray}
                        />
                        <Text style={[styles.statusText, { color: theme.colors.text }]}>
                            {motionState === 'SMOOTH_MOVEMENT' ? "Yoga in progress" :
                                motionState === 'STILL' ? "Start moving for Yoga" :
                                    "Move more smoothly"}
                        </Text>
                    </View>
                )}
                <TouchableOpacity style={styles.startButtonContainer} onPress={handleToggleSession}>
                    <LinearGradient
                        colors={isSessionActive ? ['#FF1E1E', '#990000'] : theme.colors.gradient.primary}
                        style={styles.startButton}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Text style={styles.startButtonText}>{isSessionActive ? "Stop Session" : "Start Session"}</Text>
                        <Ionicons name={isSessionActive ? "stop" : "arrow-forward"} size={24} color="#FFF" />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    mediaContainer: {
        height: 300,
        width: '100%',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        overflow: 'hidden',
        elevation: 5,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    video: {
        width: '100%',
        height: '100%',
    },
    placeholderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SIZES.medium,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    placeholderText: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    placeholderSubText: {
        fontSize: SIZES.medium,
    },
    backButton: {
        position: 'absolute',
        top: SIZES.padding,
        left: SIZES.padding,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    content: {
        padding: SIZES.padding,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SIZES.large,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: SIZES.small,
    },
    tagsRow: {
        flexDirection: 'row',
        gap: SIZES.small,
    },
    audioButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
    },
    badge: {
        paddingHorizontal: SIZES.medium,
        paddingVertical: 6,
        borderRadius: SIZES.radius,
    },
    badgeText: {
        fontWeight: 'bold',
        fontSize: SIZES.small,
    },
    infoCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.large,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    infoItem: {
        alignItems: 'center',
        flex: 1,
    },
    infoValue: {
        fontSize: SIZES.medium,
        fontWeight: 'bold',
        marginTop: 4,
    },
    infoLabel: {
        fontSize: SIZES.small,
        marginTop: 2,
    },
    divider: {
        width: 1,
        height: '80%',
        backgroundColor: '#E0E0E0',
        alignSelf: 'center',
    },
    section: {
        marginBottom: SIZES.large,
    },
    sectionTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        marginBottom: SIZES.medium,
    },
    description: {
        fontSize: SIZES.medium,
        lineHeight: 24,
        opacity: 0.8,
    },
    benefitsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SIZES.small,
    },
    benefitChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: SIZES.medium,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
    },
    benefitText: {
        fontSize: SIZES.font,
        fontWeight: '500',
    },
    stepItem: {
        flexDirection: 'row',
        marginBottom: 0,
    },
    stepIndicator: {
        alignItems: 'center',
        width: 40,
        marginRight: SIZES.small,
    },
    stepLine: {
        width: 2,
        flex: 1,
        marginBottom: -10, // Connect lines
    },
    stepNumber: {
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        zIndex: 1,
    },
    stepNumberText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    stepContent: {
        flex: 1,
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.medium,
        elevation: 1,
    },
    stepText: {
        fontSize: SIZES.medium,
        lineHeight: 22,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: SIZES.padding,
        borderTopWidth: 1,
    },
    startButtonContainer: {
        borderRadius: SIZES.radius,
        overflow: 'hidden',
        elevation: 5,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    startButton: {
        paddingVertical: SIZES.medium,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: SIZES.small,
    },
    startButtonText: {
        color: '#FFF',
        fontSize: SIZES.large,
        fontWeight: 'bold',
    },
    statusBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.05)',
        paddingVertical: 8,
        borderRadius: 12,
        marginBottom: 10,
        gap: 8,
    },
    statusText: {
        fontSize: SIZES.medium,
        fontWeight: '600',
    },
    loadingOverlay: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    loadingText: {
        marginTop: 12,
        fontSize: SIZES.medium,
        fontWeight: '600',
    },
});

export default AsanaDetailScreen;
