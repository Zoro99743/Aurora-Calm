import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import ProgressRing from '../components/ProgressRing';
import AnimatedBadge from '../components/AnimatedBadge';
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';
import { ThemeContext, themes } from '../contexts/ThemeContext';

/**
 * Enhanced Animation Showcase Screen
 * Demonstrates all new animation features and theme enhancements
 */
const EnhancedAnimationShowcase = ({ navigation }) => {
    const { theme, setTheme } = useContext(ThemeContext);

    return (
        <GradientBackground colors={theme.background}>
            <AnimatedThemeWrapper>
                <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: theme.text }]}>
                            ✨ Enhanced Animations
                        </Text>
                        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                            Experience the new premium effects
                        </Text>
                    </View>

                    {/* Theme Selector */}
                    <GlassCard style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            🎨 Choose Your Theme
                        </Text>
                        <View style={styles.themeGrid}>
                            {Object.values(themes).map((t) => (
                                <TouchableOpacity
                                    key={t.name}
                                    onPress={() => setTheme(t)}
                                    style={[
                                        styles.themeButton,
                                        theme.name === t.name && { borderColor: theme.primary, borderWidth: 3 }
                                    ]}
                                >
                                    <LinearGradient
                                        colors={t.background.slice(0, 3)}
                                        style={styles.themeGradient}
                                    >
                                        <Text style={styles.themeEmoji}>
                                            {t.displayName.split(' ')[0]}
                                        </Text>
                                        <Text style={[styles.themeName, { color: t.text }]}>
                                            {t.displayName.split(' ')[1]}
                                        </Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </GlassCard>

                    {/* Animation Stats */}
                    <GlassCard style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            📊 Current Theme Stats
                        </Text>
                        <View style={styles.statsGrid}>
                            <View style={styles.statItem}>
                                <Text style={[styles.statNumber, { color: theme.primary }]}>
                                    {theme.animations?.particles?.count || 0}
                                </Text>
                                <Text style={[styles.statLabel, { color: theme.muted }]}>
                                    Particles
                                </Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={[styles.statNumber, { color: theme.secondary }]}>
                                    {theme.animations?.wave?.count || 0}
                                </Text>
                                <Text style={[styles.statLabel, { color: theme.muted }]}>
                                    Waves
                                </Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={[styles.statNumber, { color: theme.accent }]}>
                                    {theme.background.length}
                                </Text>
                                <Text style={[styles.statLabel, { color: theme.muted }]}>
                                    Gradients
                                </Text>
                            </View>
                        </View>
                    </GlassCard>

                    {/* Floating Cards Demo */}
                    <GlassCard style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            🎈 Float Animation
                        </Text>
                        <Text style={[styles.description, { color: theme.textSecondary }]}>
                            Cards gently float up and down
                        </Text>
                        <View style={styles.cardsRow}>
                            <GlassCard style={styles.miniCard} intensity="light">
                                <Text style={[styles.miniCardText, { color: theme.primary }]}>
                                    Floating
                                </Text>
                            </GlassCard>
                            <GlassCard style={styles.miniCard} intensity="medium">
                                <Text style={[styles.miniCardText, { color: theme.secondary }]}>
                                    Cards
                                </Text>
                            </GlassCard>
                            <GlassCard style={styles.miniCard} intensity="strong">
                                <Text style={[styles.miniCardText, { color: theme.accent }]}>
                                    Demo
                                </Text>
                            </GlassCard>
                        </View>
                    </GlassCard>

                    {/* Progress Ring with Glow */}
                    <GlassCard style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            ⭕ Glowing Progress Ring
                        </Text>
                        <Text style={[styles.description, { color: theme.textSecondary }]}>
                            With pulsing glow and rotation
                        </Text>
                        <View style={styles.progressContainer}>
                            <ProgressRing
                                progress={0.75}
                                size={140}
                                strokeWidth={12}
                                color={theme.primary}
                                label="Progress"
                            />
                        </View>
                    </GlassCard>

                    {/* Badges with Shimmer */}
                    <GlassCard style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            🏆 Animated Badges
                        </Text>
                        <Text style={[styles.description, { color: theme.textSecondary }]}>
                            With shimmer and rotation effects
                        </Text>
                        <View style={styles.badgesRow}>
                            <AnimatedBadge
                                icon="🌟"
                                name="Starter"
                                description="Level 1"
                                gradient={[theme.primary, theme.secondary]}
                                size="small"
                            />
                            <AnimatedBadge
                                icon="⭐"
                                name="Pro"
                                description="Level 5"
                                gradient={[theme.secondary, theme.accent]}
                                size="medium"
                            />
                            <AnimatedBadge
                                icon="✨"
                                name="Master"
                                description="Level 10"
                                gradient={[theme.accent, theme.primary]}
                                size="small"
                            />
                        </View>
                    </GlassCard>

                    {/* Animation Features List */}
                    <GlassCard style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            🌟 New Animation Features
                        </Text>
                        {[
                            { icon: '🎾', name: 'Bounce', desc: 'Gentle bouncing for buttons' },
                            { icon: '✨', name: 'Glow', desc: 'Pulsing glow effects' },
                            { icon: '🎈', name: 'Float', desc: 'Smooth floating motion' },
                            { icon: '💧', name: 'Ripple', desc: 'Expanding ripple effects' },
                            { icon: '🌊', name: 'Waves', desc: 'Flowing background waves' },
                            { icon: '⭐', name: 'Particles', desc: 'Rising particle effects' },
                            { icon: '💎', name: 'Shimmer', desc: 'Light sweep animations' },
                        ].map((feature, index) => (
                            <View key={index} style={styles.featureItem}>
                                <Text style={styles.featureIcon}>{feature.icon}</Text>
                                <View style={styles.featureText}>
                                    <Text style={[styles.featureName, { color: theme.text }]}>
                                        {feature.name}
                                    </Text>
                                    <Text style={[styles.featureDesc, { color: theme.muted }]}>
                                        {feature.desc}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </GlassCard>

                    {/* Color Palette */}
                    <GlassCard style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>
                            🎨 Enhanced Color Palette
                        </Text>
                        <View style={styles.colorGrid}>
                            {[
                                { label: 'Primary', color: theme.primary },
                                { label: 'Secondary', color: theme.secondary },
                                { label: 'Accent', color: theme.accent },
                                { label: 'Muted', color: theme.muted },
                            ].map((item, index) => (
                                <View key={index} style={styles.colorItem}>
                                    <View style={[styles.colorSwatch, { backgroundColor: item.color }]} />
                                    <Text style={[styles.colorLabel, { color: theme.textSecondary }]}>
                                        {item.label}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </GlassCard>

                    {/* Back Button */}
                    <TouchableOpacity
                        style={[styles.backButton, { backgroundColor: theme.primary }]}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backButtonText}>← Back to App</Text>
                    </TouchableOpacity>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </AnimatedThemeWrapper>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: '500',
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 12,
    },
    description: {
        fontSize: 14,
        marginBottom: 16,
    },
    themeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'center',
    },
    themeButton: {
        width: 90,
        height: 90,
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    themeGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    themeEmoji: {
        fontSize: 32,
        marginBottom: 4,
    },
    themeName: {
        fontSize: 12,
        fontWeight: '700',
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 36,
        fontWeight: '800',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        fontWeight: '600',
    },
    cardsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        gap: 12,
    },
    miniCard: {
        flex: 1,
        paddingVertical: 20,
        alignItems: 'center',
    },
    miniCardText: {
        fontSize: 14,
        fontWeight: '700',
    },
    progressContainer: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    badgesRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 10,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    featureIcon: {
        fontSize: 28,
        marginRight: 16,
    },
    featureText: {
        flex: 1,
    },
    featureName: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 2,
    },
    featureDesc: {
        fontSize: 13,
    },
    colorGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
    },
    colorItem: {
        alignItems: 'center',
        width: '22%',
    },
    colorSwatch: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    colorLabel: {
        fontSize: 11,
        fontWeight: '600',
    },
    backButton: {
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 10,
    },
    backButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default EnhancedAnimationShowcase;
