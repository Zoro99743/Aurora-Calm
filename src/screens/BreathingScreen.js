import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Animated,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/ThemeContext';
import { useAchievement } from '../context/AchievementContext';
import AchievementUnlockedModal from '../components/AchievementUnlockedModal';
import ScreenWrapper from '../components/ScreenWrapper';

const { width, height } = Dimensions.get('window');

const breathingPatterns = {
    box: {
        name: 'Box Breathing',
        description: 'Equal parts inhale, hold, exhale, hold',
        icon: '⬜',
        phases: [
            { name: 'Inhale', duration: 4, color: '#4ECDC4' },
            { name: 'Hold', duration: 4, color: '#FFD93D' },
            { name: 'Exhale', duration: 4, color: '#FF6B6B' },
            { name: 'Hold', duration: 4, color: '#A78BFA' },
        ],
    },
    '478': {
        name: '4-7-8 Breathing',
        description: 'Calming technique for sleep and anxiety',
        icon: '😴',
        phases: [
            { name: 'Inhale', duration: 4, color: '#4ECDC4' },
            { name: 'Hold', duration: 7, color: '#FFD93D' },
            { name: 'Exhale', duration: 8, color: '#FF6B6B' },
        ],
    },
    deep: {
        name: 'Deep Breathing',
        description: 'Long, slow breaths for relaxation',
        icon: '🌊',
        phases: [
            { name: 'Inhale', duration: 5, color: '#4ECDC4' },
            { name: 'Exhale', duration: 5, color: '#FF6B6B' },
        ],
    },
    energizing: {
        name: 'Energizing Breath',
        description: 'Quick breaths to boost energy',
        icon: '⚡',
        phases: [
            { name: 'Inhale', duration: 2, color: '#4ECDC4' },
            { name: 'Exhale', duration: 2, color: '#FF6B6B' },
        ],
    },
    calm: {
        name: 'Calming Breath',
        description: 'Extended exhale for relaxation',
        icon: '🍃',
        phases: [
            { name: 'Inhale', duration: 4, color: '#4ECDC4' },
            { name: 'Exhale', duration: 6, color: '#FF6B6B' },
        ],
    },
};

const BreathingScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { logSession } = useAchievement();
    const [unlockedAchievement, setUnlockedAchievement] = useState(null);
    const [selectedPattern, setSelectedPattern] = useState(null);
    const [isActive, setIsActive] = useState(false);
    const [currentPhase, setCurrentPhase] = useState(0);
    const [countdown, setCountdown] = useState(0);
    const [totalCycles, setTotalCycles] = useState(0);

    const scaleAnim = useRef(new Animated.Value(1)).current;
    const opacityAnim = useRef(new Animated.Value(1)).current;
    const startTimeRef = useRef(null);

    useEffect(() => {
        if (isActive && selectedPattern) {
            const pattern = breathingPatterns[selectedPattern];
            const phase = pattern.phases[currentPhase];

            setCountdown(phase.duration);

            // Animate based on phase
            if (phase.name === 'Inhale') {
                Animated.parallel([
                    Animated.timing(scaleAnim, {
                        toValue: 1.5,
                        duration: phase.duration * 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(opacityAnim, {
                        toValue: 1,
                        duration: phase.duration * 1000,
                        useNativeDriver: true,
                    }),
                ]).start();
            } else if (phase.name === 'Exhale') {
                Animated.parallel([
                    Animated.timing(scaleAnim, {
                        toValue: 0.7,
                        duration: phase.duration * 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(opacityAnim, {
                        toValue: 0.5,
                        duration: phase.duration * 1000,
                        useNativeDriver: true,
                    }),
                ]).start();
            } else {
                // Hold
                Animated.parallel([
                    Animated.timing(scaleAnim, {
                        toValue: scaleAnim._value,
                        duration: phase.duration * 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(opacityAnim, {
                        toValue: 0.8,
                        duration: phase.duration * 1000,
                        useNativeDriver: true,
                    }),
                ]).start();
            }

            // Countdown timer
            const interval = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        clearInterval(interval);
                        // Move to next phase
                        setCurrentPhase((prevPhase) => {
                            const nextPhase = (prevPhase + 1) % pattern.phases.length;
                            if (nextPhase === 0) {
                                setTotalCycles((c) => c + 1);
                                Haptics.notificationAsync(
                                    Haptics.NotificationFeedbackType.Success
                                );
                            } else {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                            }
                            return nextPhase;
                        });
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);

            return () => clearInterval(interval);
        }
    }, [isActive, currentPhase, selectedPattern]);

    const startBreathing = (patternKey) => {
        setSelectedPattern(patternKey);
        setIsActive(true);
        setCurrentPhase(0);
        setTotalCycles(0);
        startTimeRef.current = Date.now();
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    };

    const stopBreathing = async () => {
        setIsActive(false);
        setSelectedPattern(null);
        scaleAnim.setValue(1);
        opacityAnim.setValue(1);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

        if (startTimeRef.current) {
            const durationMinutes = (Date.now() - startTimeRef.current) / 1000 / 60;
            // Only log if session was at least 30 seconds
            if (durationMinutes >= 0.5) {
                const newAchievements = await logSession(durationMinutes, 'breathing');
                if (newAchievements && newAchievements.length > 0) {
                    setUnlockedAchievement(newAchievements[0]);
                }
            }
            startTimeRef.current = null;
        }
    };

    if (isActive && selectedPattern) {
        const pattern = breathingPatterns[selectedPattern];
        const phase = pattern.phases[currentPhase];

        return (
            <ScreenWrapper showBackButton={false}>
                <LinearGradient
                    colors={[phase.color + '40', theme.colors.background]}
                    style={styles.activeContainer}
                >
                    {/* Header */}
                    <View style={styles.activeHeader}>
                        <TouchableOpacity onPress={stopBreathing} style={styles.closeButton}>
                            <Ionicons name="close" size={28} color={theme.colors.text} />
                        </TouchableOpacity>
                        <Text style={[styles.patternName, { color: theme.colors.text }]}>
                            {pattern.name}
                        </Text>
                        <View style={styles.cycleCounter}>
                            <Text style={[styles.cycleText, { color: theme.colors.text }]}>
                                {totalCycles} cycles
                            </Text>
                        </View>
                    </View>

                    {/* Breathing Circle */}
                    <View style={styles.breathingContainer}>
                        <Animated.View
                            style={[
                                styles.breathingCircle,
                                {
                                    backgroundColor: phase.color,
                                    transform: [{ scale: scaleAnim }],
                                    opacity: opacityAnim,
                                },
                            ]}
                        >
                            <Text style={styles.phaseText}>{phase.name}</Text>
                            <Text style={styles.countdownText}>{countdown}</Text>
                        </Animated.View>
                    </View>

                    {/* Instructions */}
                    <View style={styles.instructionsContainer}>
                        <Text style={[styles.instructionText, { color: theme.colors.text }]}>
                            {phase.name === 'Inhale' && 'Breathe in slowly through your nose'}
                            {phase.name === 'Exhale' && 'Breathe out slowly through your mouth'}
                            {phase.name === 'Hold' && 'Hold your breath gently'}
                        </Text>
                    </View>

                    {/* Phase Indicators */}
                    <View style={styles.phaseIndicators}>
                        {pattern.phases.map((p, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.phaseIndicator,
                                    {
                                        backgroundColor:
                                            index === currentPhase
                                                ? p.color
                                                : theme.colors.surface + '40',
                                    },
                                ]}
                            />
                        ))}
                    </View>
                </LinearGradient>
            </ScreenWrapper>
        );
    }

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
                        <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        Breathing Exercises
                    </Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Pattern Selection */}
                <View style={styles.content}>
                    <Text style={[styles.subtitle, { color: theme.colors.text }]}>
                        Choose a breathing pattern
                    </Text>

                    {Object.entries(breathingPatterns).map(([key, pattern]) => (
                        <TouchableOpacity
                            key={key}
                            style={[
                                styles.patternCard,
                                { backgroundColor: theme.colors.surface + '80' },
                            ]}
                            onPress={() => startBreathing(key)}
                        >
                            <View style={styles.patternIcon}>
                                <Text style={styles.patternIconText}>{pattern.icon}</Text>
                            </View>
                            <View style={styles.patternInfo}>
                                <Text style={[styles.patternTitle, { color: theme.colors.text }]}>
                                    {pattern.name}
                                </Text>
                                <Text
                                    style={[
                                        styles.patternDescription,
                                        { color: theme.colors.text + 'CC' },
                                    ]}
                                >
                                    {pattern.description}
                                </Text>
                                <View style={styles.patternPhases}>
                                    {pattern.phases.map((phase, index) => (
                                        <View key={index} style={styles.phaseTag}>
                                            <View
                                                style={[
                                                    styles.phaseColorDot,
                                                    { backgroundColor: phase.color },
                                                ]}
                                            />
                                            <Text
                                                style={[
                                                    styles.phaseTagText,
                                                    { color: theme.colors.text },
                                                ]}
                                            >
                                                {phase.name} {phase.duration}s
                                            </Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                            <Ionicons
                                name="chevron-forward"
                                size={24}
                                color={theme.colors.primary}
                            />
                        </TouchableOpacity>
                    ))}
                </View>
            </LinearGradient>

            <AchievementUnlockedModal
                visible={!!unlockedAchievement}
                achievement={unlockedAchievement}
                onClose={() => setUnlockedAchievement(null)}
            />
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
        padding: 20,
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 20,
    },
    patternCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderRadius: 16,
        marginBottom: 15,
    },
    patternIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    patternIconText: {
        fontSize: 32,
    },
    patternInfo: {
        flex: 1,
    },
    patternTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 4,
    },
    patternDescription: {
        fontSize: 14,
        marginBottom: 8,
    },
    patternPhases: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    phaseTag: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 12,
        marginTop: 4,
    },
    phaseColorDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 4,
    },
    phaseTagText: {
        fontSize: 12,
    },
    activeContainer: {
        flex: 1,
    },
    activeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    closeButton: {
        padding: 8,
    },
    patternName: {
        fontSize: 20,
        fontWeight: '600',
    },
    cycleCounter: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    cycleText: {
        fontSize: 14,
        fontWeight: '600',
    },
    breathingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    breathingCircle: {
        width: 200,
        height: 200,
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    phaseText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 10,
    },
    countdownText: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#FFF',
    },
    instructionsContainer: {
        paddingHorizontal: 40,
        paddingVertical: 30,
        alignItems: 'center',
    },
    instructionText: {
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 24,
    },
    phaseIndicators: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingBottom: 40,
    },
    phaseIndicator: {
        width: 40,
        height: 6,
        borderRadius: 3,
        marginHorizontal: 4,
    },
});

export default BreathingScreen;
