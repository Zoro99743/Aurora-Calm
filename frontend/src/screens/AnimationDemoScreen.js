import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';
import { useThemeAnimations, useWaveAnimations, useParticleAnimations } from '../hooks/useThemeAnimations';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import { LinearGradient } from 'expo-linear-gradient';

/**
 * AnimationDemoScreen - Showcases all theme animation features
 * This screen demonstrates the various animation capabilities
 */
const AnimationDemoScreen = ({ navigation }) => {
    const { theme } = useContext(ThemeContext);

    const {
        entranceStyle,
        pulseStyle,
        rotateStyle,
        createStaggeredEntrance,
    } = useThemeAnimations({
        enableEntrance: true,
        enablePulse: true,
        autoStart: true,
    });

    const features = [
        { icon: '🎭', title: 'Entrance Animations', desc: 'Fade, scale, and slide' },
        { icon: '💓', title: 'Pulse Effects', desc: 'Breathing animations' },
        { icon: '✨', title: 'Shimmer Effects', desc: 'Light sweep animations' },
        { icon: '🌊', title: 'Wave Animations', desc: 'Expanding circles' },
        { icon: '⭐', title: 'Particle Effects', desc: 'Floating elements' },
        { icon: '🔄', title: 'Theme-Aware', desc: 'Adapts to each theme' },
    ];

    return (
        <GradientBackground colors={theme.background}>
            <AnimatedThemeWrapper enableAnimations={true}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: theme.text }]}>
                            🎨 Animation Showcase
                        </Text>
                        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                            Experience premium theme animations
                        </Text>
                    </View>

                    {/* Current Theme Info */}
                    <GlassCard style={styles.themeCard}>
                        <LinearGradient
                            colors={[theme.primary, theme.secondary, theme.accent]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.themeGradient}
                        >
                            <Text style={styles.themeEmoji}>{theme.displayName.split(' ')[0]}</Text>
                        </LinearGradient>
                        <Text style={[styles.themeName, { color: theme.text }]}>
                            {theme.displayName}
                        </Text>
                        <Text style={[styles.themeDesc, { color: theme.textSecondary }]}>
                            Currently Active Theme
                        </Text>
                    </GlassCard>

                    {/* Animation Features */}
                    <View style={styles.featuresContainer}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            ✨ Animation Features
                        </Text>

                        <View style={styles.featureGrid}>
                            {features.map((feature, index) => (
                                <GlassCard key={index} style={styles.featureCard}>
                                    <Text style={styles.featureIcon}>{feature.icon}</Text>
                                    <Text style={[styles.featureTitle, { color: theme.text }]}>
                                        {feature.title}
                                    </Text>
                                    <Text style={[styles.featureDesc, { color: theme.textSecondary }]}>
                                        {feature.desc}
                                    </Text>
                                </GlassCard>
                            ))}
                        </View>
                    </View>

                    {/* Animation Stats */}
                    <GlassCard style={styles.statsCard}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            📊 Current Theme Animations
                        </Text>

                        <View style={styles.statsList}>
                            <View style={styles.statItem}>
                                <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                                    Entrance Duration
                                </Text>
                                <Text style={[styles.statValue, { color: theme.primary }]}>
                                    {theme.animations.entrance.fadeInDuration}ms
                                </Text>
                            </View>

                            <View style={styles.statItem}>
                                <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                                    Pulse Duration
                                </Text>
                                <Text style={[styles.statValue, { color: theme.primary }]}>
                                    {theme.animations.pulse.duration}ms
                                </Text>
                            </View>

                            <View style={styles.statItem}>
                                <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                                    Wave Count
                                </Text>
                                <Text style={[styles.statValue, { color: theme.primary }]}>
                                    {theme.animations.wave.count}
                                </Text>
                            </View>

                            <View style={styles.statItem}>
                                <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                                    Particle Count
                                </Text>
                                <Text style={[styles.statValue, { color: theme.primary }]}>
                                    {theme.animations.particles.count}
                                </Text>
                            </View>
                        </View>
                    </GlassCard>

                    {/* Pulsing Demo Button */}
                    <View style={styles.demoSection}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            💓 Pulse Animation Demo
                        </Text>

                        <View style={pulseStyle}>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={styles.demoButton}
                            >
                                <LinearGradient
                                    colors={[theme.primary, theme.secondary]}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.demoButtonGradient}
                                >
                                    <Text style={[styles.demoButtonText, {
                                        color: theme.name === 'light' ? '#1e1b4b' : '#ffffff'
                                    }]}>
                                        Pulsing Button ✨
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Info Card */}
                    <GlassCard style={styles.infoCard}>
                        <Text style={[styles.infoTitle, { color: theme.text }]}>
                            💡 How It Works
                        </Text>
                        <Text style={[styles.infoText, { color: theme.textSecondary }]}>
                            Each theme has unique animation configurations. When you switch themes,
                            all animations automatically adapt to match the new theme's personality.
                        </Text>
                        <Text style={[styles.infoText, { color: theme.textSecondary }]}>
                            Try changing themes in the Welcome screen to see different animation
                            timings, colors, and effects!
                        </Text>
                    </GlassCard>

                    {/* Back Button */}
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={[styles.backButtonText, { color: theme.primary }]}>
                            ← Back to App
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </AnimatedThemeWrapper>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    scrollContent: {
        flexGrow: 1,
        padding: 20,
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        letterSpacing: 1,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        fontWeight: '500',
        textAlign: 'center',
    },
    themeCard: {
        alignItems: 'center',
        padding: 24,
        marginBottom: 32,
    },
    themeGradient: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    themeEmoji: {
        fontSize: 40,
    },
    themeName: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 4,
    },
    themeDesc: {
        fontSize: 14,
        fontWeight: '500',
    },
    featuresContainer: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 16,
        letterSpacing: 0.5,
    },
    featureGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'space-between',
    },
    featureCard: {
        width: '48%',
        padding: 16,
        alignItems: 'center',
    },
    featureIcon: {
        fontSize: 32,
        marginBottom: 8,
    },
    featureTitle: {
        fontSize: 14,
        fontWeight: '700',
        marginBottom: 4,
        textAlign: 'center',
    },
    featureDesc: {
        fontSize: 12,
        fontWeight: '500',
        textAlign: 'center',
    },
    statsCard: {
        padding: 20,
        marginBottom: 32,
    },
    statsList: {
        gap: 16,
    },
    statItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statLabel: {
        fontSize: 14,
        fontWeight: '600',
    },
    statValue: {
        fontSize: 16,
        fontWeight: '700',
    },
    demoSection: {
        marginBottom: 32,
    },
    demoButton: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
        marginTop: 16,
    },
    demoButtonGradient: {
        paddingVertical: 16,
        paddingHorizontal: 24,
        alignItems: 'center',
    },
    demoButtonText: {
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    infoCard: {
        padding: 20,
        marginBottom: 24,
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
    },
    infoText: {
        fontSize: 14,
        lineHeight: 22,
        marginBottom: 12,
    },
    backButton: {
        padding: 16,
        alignItems: 'center',
    },
    backButtonText: {
        fontSize: 16,
        fontWeight: '600',
    },
});

export default AnimationDemoScreen;
