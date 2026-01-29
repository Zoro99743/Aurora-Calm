import React, { useContext, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Dimensions,
    ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import { ThemeContext } from '../contexts/ThemeContext';
import { usePlayback } from '../hooks/usePlayback';
import { addCompletedSession, syncSessionToAPI } from '../utils/storage';

const { width } = Dimensions.get('window');

const SessionPlayerScreen = ({ route, navigation }) => {
    const { theme } = useContext(ThemeContext);
    const { session } = route.params;

    // Animation values
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const progressAnim = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    // Handle session completion
    const handleComplete = async () => {
        try {
            // Save session completion locally
            const completedSession = await addCompletedSession({
                sessionId: session._id,
                sessionTitle: session.title,
                durationMinutes: session.durationMinutes,
            });

            // Sync to API (if available)
            await syncSessionToAPI(completedSession);

            // Navigate to Dashboard
            navigation.replace('Dashboard');
        } catch (error) {
            console.error('Error completing session:', error);
            // Still navigate even if save fails
            navigation.replace('Dashboard');
        }
    };

    // Use playback hook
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
        session.audioUrl || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Fallback URL
        session.durationMinutes,
        handleComplete
    );

    // Breathing pulse animation
    useEffect(() => {
        if (isPlaying) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.2,
                        duration: 3000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 3000,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        } else {
            pulseAnim.setValue(1);
        }
    }, [isPlaying]);

    // Progress bar animation
    useEffect(() => {
        Animated.timing(progressAnim, {
            toValue: progress,
            duration: 100,
            useNativeDriver: false,
        }).start();
    }, [progress]);

    // Fade in animation
    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
        }).start();
    }, []);

    if (error) {
        return (
            <GradientBackground colors={theme.background}>
                <View style={styles.errorContainer}>
                    <Text style={[styles.errorText, { color: theme.text }]}>
                        Error loading audio: {error}
                    </Text>
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: theme.secondary }]}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.buttonText}>Go Back</Text>
                    </TouchableOpacity>
                </View>
            </GradientBackground>
        );
    }

    return (
        <GradientBackground colors={theme.background}>
            <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={[styles.backButton, { color: theme.muted }]}>← Back</Text>
                    </TouchableOpacity>
                </View>

                {/* Session Info */}
                <View style={styles.sessionInfo}>
                    <Text style={[styles.title, { color: theme.text }]}>{session.title}</Text>
                    <Text style={[styles.description, { color: theme.muted }]}>
                        {session.description}
                    </Text>
                    <View style={styles.durationBadge}>
                        <Text style={[styles.durationText, { color: theme.secondary }]}>
                            {session.durationMinutes} min session
                        </Text>
                    </View>
                </View>

                {/* Breathing Circle Animation */}
                <View style={styles.animationContainer}>
                    <Animated.View
                        style={[
                            styles.breathingCircle,
                            {
                                transform: [{ scale: pulseAnim }],
                                opacity: isPlaying ? 0.8 : 0.3,
                            },
                        ]}
                    >
                        <LinearGradient
                            colors={theme.background}
                            style={styles.gradientCircle}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <Text style={styles.breathingIcon}>🧘‍♀️</Text>
                        </LinearGradient>
                    </Animated.View>
                </View>

                {/* Timer Display */}
                <GlassCard style={styles.timerCard}>
                    <View style={styles.timerContainer}>
                        <Text style={[styles.timerLabel, { color: theme.muted }]}>
                            {isPlaying ? 'Time Remaining' : 'Duration'}
                        </Text>
                        <Text style={[styles.timerText, { color: theme.text }]}>
                            {formatTime(isPlaying ? remainingTime : targetDuration)}
                        </Text>
                    </View>

                    {/* Progress Bar */}
                    <View style={[styles.progressBarContainer, { backgroundColor: theme.border }]}>
                        <Animated.View
                            style={[
                                styles.progressBar,
                                {
                                    backgroundColor: theme.secondary,
                                    width: progressAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: ['0%', '100%'],
                                    }),
                                },
                            ]}
                        />
                    </View>

                    <View style={styles.progressLabels}>
                        <Text style={[styles.progressLabel, { color: theme.muted }]}>
                            {formatTime(position)}
                        </Text>
                        <Text style={[styles.progressLabel, { color: theme.muted }]}>
                            {formatTime(targetDuration)}
                        </Text>
                    </View>
                </GlassCard>

                {/* Play/Pause Button */}
                <TouchableOpacity
                    style={[styles.playButton, { backgroundColor: theme.secondary }]}
                    onPress={togglePlayPause}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.playButtonText}>{isPlaying ? '⏸ Pause' : '▶ Play'}</Text>
                    )}
                </TouchableOpacity>

                {/* Breathing Guide */}
                {isPlaying && (
                    <Animated.View style={[styles.breathingGuide, { opacity: fadeAnim }]}>
                        <Text style={[styles.breathingText, { color: theme.muted }]}>
                            Breathe in... and out...
                        </Text>
                    </Animated.View>
                )}
            </Animated.View>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    header: {
        marginBottom: 20,
    },
    backButton: {
        fontSize: 16,
        fontWeight: '600',
    },
    sessionInfo: {
        marginBottom: 30,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 8,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        marginBottom: 12,
    },
    durationBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: 'rgba(124, 179, 66, 0.1)',
    },
    durationText: {
        fontSize: 14,
        fontWeight: '600',
    },
    animationContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 40,
    },
    breathingCircle: {
        width: 200,
        height: 200,
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    gradientCircle: {
        width: '100%',
        height: '100%',
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: 'rgba(124, 179, 66, 0.3)',
    },
    breathingIcon: {
        fontSize: 80,
    },
    timerCard: {
        marginBottom: 24,
    },
    timerContainer: {
        alignItems: 'center',
        marginBottom: 16,
    },
    timerLabel: {
        fontSize: 14,
        marginBottom: 4,
    },
    timerText: {
        fontSize: 48,
        fontWeight: '700',
        fontVariant: ['tabular-nums'],
    },
    progressBarContainer: {
        height: 8,
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 8,
    },
    progressBar: {
        height: '100%',
        borderRadius: 4,
    },
    progressLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    progressLabel: {
        fontSize: 12,
    },
    playButton: {
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    playButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
    breathingGuide: {
        marginTop: 24,
        alignItems: 'center',
    },
    breathingText: {
        fontSize: 16,
        fontStyle: 'italic',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    errorText: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 20,
    },
    button: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default SessionPlayerScreen;
