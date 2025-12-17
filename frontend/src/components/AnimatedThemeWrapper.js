import React, { useEffect, useRef, useContext } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemeContext } from '../contexts/ThemeContext';

const { width, height } = Dimensions.get('window');

/**
 * AnimatedThemeWrapper - Wraps content with premium intro-like animations
 * based on the current theme's animation configuration
 */
const AnimatedThemeWrapper = ({ children, enableAnimations = true }) => {
    const { theme } = useContext(ThemeContext);

    // Animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.95)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const shimmerAnim = useRef(new Animated.Value(0)).current;

    // Wave animations
    const waveAnims = useRef(
        Array(theme.animations?.wave?.count || 3)
            .fill(0)
            .map(() => new Animated.Value(0))
    ).current;

    // Particle animations
    const particleAnims = useRef(
        Array(theme.animations?.particles?.count || 5)
            .fill(0)
            .map(() => ({
                y: new Animated.Value(0),
                opacity: new Animated.Value(0),
            }))
    ).current;

    useEffect(() => {
        if (!enableAnimations) {
            fadeAnim.setValue(1);
            scaleAnim.setValue(1);
            slideAnim.setValue(0);
            return;
        }

        const animations = theme.animations || {};

        // Reset animations
        fadeAnim.setValue(0);
        scaleAnim.setValue(0.95);
        slideAnim.setValue(30);

        // Entrance animations
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: animations.entrance?.fadeInDuration || 1000,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: animations.entrance?.slideInDuration || 600,
                useNativeDriver: true,
            }),
        ]).start();

        // Pulse animation
        if (animations.pulse?.enabled) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: animations.pulse.scale || 1.05,
                        duration: animations.pulse.duration / 2 || 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: animations.pulse.duration / 2 || 1000,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        }

        // Shimmer animation
        if (animations.shimmer?.enabled) {
            Animated.loop(
                Animated.timing(shimmerAnim, {
                    toValue: 1,
                    duration: animations.shimmer.duration || 3000,
                    useNativeDriver: true,
                })
            ).start();
        }

        // Wave animations
        if (animations.wave?.enabled) {
            waveAnims.forEach((anim, index) => {
                Animated.loop(
                    Animated.timing(anim, {
                        toValue: 1,
                        duration: (animations.wave.duration || 4000) + index * 500,
                        useNativeDriver: true,
                    })
                ).start();
            });
        }

        // Particle animations
        if (animations.particles?.enabled) {
            particleAnims.forEach((anim, index) => {
                Animated.loop(
                    Animated.sequence([
                        Animated.delay(index * 800),
                        Animated.parallel([
                            Animated.timing(anim.y, {
                                toValue: 1,
                                duration: 4000 + index * 500,
                                useNativeDriver: true,
                            }),
                            Animated.sequence([
                                Animated.timing(anim.opacity, {
                                    toValue: 1,
                                    duration: 1000,
                                    useNativeDriver: true,
                                }),
                                Animated.delay(2000),
                                Animated.timing(anim.opacity, {
                                    toValue: 0,
                                    duration: 1000,
                                    useNativeDriver: true,
                                }),
                            ]),
                        ]),
                        Animated.timing(anim.y, {
                            toValue: 0,
                            duration: 0,
                            useNativeDriver: true,
                        }),
                    ])
                ).start();
            });
        }
    }, [theme]);

    const shimmerTranslate = shimmerAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-width, width],
    });

    return (
        <View style={styles.container}>
            {/* Animated Background Waves */}
            {enableAnimations && theme.animations?.wave?.enabled && (
                <View style={styles.wavesContainer}>
                    {waveAnims.map((anim, index) => {
                        const scale = anim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [1, 2.5],
                        });
                        const opacity = anim.interpolate({
                            inputRange: [0, 0.5, 1],
                            outputRange: [0.3, 0.15, 0],
                        });
                        const waveColor = theme.animations.wave.colors[index % theme.animations.wave.colors.length];

                        return (
                            <Animated.View
                                key={index}
                                style={[
                                    styles.wave,
                                    {
                                        backgroundColor: waveColor,
                                        transform: [{ scale }],
                                        opacity,
                                        zIndex: -index,
                                    },
                                ]}
                            />
                        );
                    })}
                </View>
            )}

            {/* Floating Particles */}
            {enableAnimations && theme.animations?.particles?.enabled && (
                <View style={styles.particlesContainer}>
                    {particleAnims.map((anim, index) => {
                        const translateY = anim.y.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0, -height * 0.8],
                        });
                        const particleColor = theme.animations.particles.colors[index % theme.animations.particles.colors.length];
                        const leftPosition = `${20 + (index * 15) % 60}%`;

                        return (
                            <Animated.View
                                key={index}
                                style={[
                                    styles.particle,
                                    {
                                        backgroundColor: particleColor,
                                        left: leftPosition,
                                        transform: [{ translateY }],
                                        opacity: anim.opacity,
                                    },
                                ]}
                            />
                        );
                    })}
                </View>
            )}

            {/* Shimmer Effect */}
            {enableAnimations && theme.animations?.shimmer?.enabled && (
                <Animated.View
                    style={[
                        styles.shimmer,
                        {
                            opacity: theme.animations.shimmer.opacity || 0.3,
                            transform: [{ translateX: shimmerTranslate }],
                        },
                    ]}
                >
                    <LinearGradient
                        colors={[
                            'transparent',
                            `${theme.primary}40`,
                            `${theme.secondary}40`,
                            'transparent',
                        ]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.shimmerGradient}
                    />
                </Animated.View>
            )}

            {/* Main Content with Entrance Animations */}
            <Animated.View
                style={[
                    styles.content,
                    enableAnimations && {
                        opacity: fadeAnim,
                        transform: [
                            { translateY: slideAnim },
                            { scale: scaleAnim },
                        ],
                    },
                ]}
            >
                {children}
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative',
    },
    wavesContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    wave: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
    },
    particlesContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
    },
    particle: {
        position: 'absolute',
        width: 8,
        height: 8,
        borderRadius: 4,
        bottom: 0,
    },
    shimmer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
    },
    shimmerGradient: {
        flex: 1,
        width: width * 2,
    },
    content: {
        flex: 1,
        zIndex: 1,
    },
});

export default AnimatedThemeWrapper;
