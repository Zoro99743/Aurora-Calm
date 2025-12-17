import { useContext, useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';

/**
 * Custom hook to access theme animations
 * Returns animation values and utilities based on current theme
 */
export const useThemeAnimations = (options = {}) => {
    const { theme } = useContext(ThemeContext);
    const {
        enableEntrance = true,
        enablePulse = false,
        enableShimmer = false,
        autoStart = true,
    } = options;

    // Animation values
    const fadeAnim = useRef(new Animated.Value(enableEntrance ? 0 : 1)).current;
    const scaleAnim = useRef(new Animated.Value(enableEntrance ? 0.9 : 1)).current;
    const slideAnim = useRef(new Animated.Value(enableEntrance ? 50 : 0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const shimmerAnim = useRef(new Animated.Value(0)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (!autoStart) return;

        const animations = theme.animations || {};
        const animationsToRun = [];

        // Entrance animations
        if (enableEntrance) {
            fadeAnim.setValue(0);
            scaleAnim.setValue(0.9);
            slideAnim.setValue(50);

            animationsToRun.push(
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
                ])
            );
        }

        // Pulse animation
        if (enablePulse && animations.pulse?.enabled) {
            const pulseLoop = Animated.loop(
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
            );
            animationsToRun.push(pulseLoop);
        }

        // Shimmer animation
        if (enableShimmer && animations.shimmer?.enabled) {
            const shimmerLoop = Animated.loop(
                Animated.timing(shimmerAnim, {
                    toValue: 1,
                    duration: animations.shimmer.duration || 3000,
                    useNativeDriver: true,
                })
            );
            animationsToRun.push(shimmerLoop);
        }

        // Start all animations
        if (enableEntrance) {
            Animated.sequence([
                animationsToRun[0], // Entrance first
                Animated.parallel(animationsToRun.slice(1)), // Then loops
            ]).start();
        } else {
            Animated.parallel(animationsToRun).start();
        }
    }, [theme, autoStart]);

    // Interpolations
    const spin = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    // Utility functions
    const startRotation = (duration = 10000) => {
        Animated.loop(
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration,
                useNativeDriver: true,
            })
        ).start();
    };

    const startPulse = () => {
        const animations = theme.animations || {};
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: animations.pulse?.scale || 1.05,
                    duration: (animations.pulse?.duration || 2000) / 2,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: (animations.pulse?.duration || 2000) / 2,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    };

    const startShimmer = () => {
        const animations = theme.animations || {};
        Animated.loop(
            Animated.timing(shimmerAnim, {
                toValue: 1,
                duration: animations.shimmer?.duration || 3000,
                useNativeDriver: true,
            })
        ).start();
    };

    const createStaggeredEntrance = (items, delay) => {
        const animations = theme.animations || {};
        const staggerDelay = delay || animations.entrance?.staggerDelay || 100;

        return items.map((_, index) => {
            const itemFade = new Animated.Value(0);
            const itemSlide = new Animated.Value(30);

            Animated.sequence([
                Animated.delay(index * staggerDelay),
                Animated.parallel([
                    Animated.timing(itemFade, {
                        toValue: 1,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                    Animated.timing(itemSlide, {
                        toValue: 0,
                        duration: 400,
                        useNativeDriver: true,
                    }),
                ]),
            ]).start();

            return {
                opacity: itemFade,
                translateY: itemSlide,
            };
        });
    };

    return {
        // Animation values
        fadeAnim,
        scaleAnim,
        slideAnim,
        pulseAnim,
        shimmerAnim,
        rotateAnim,

        // Interpolations
        spin,

        // Utility functions
        startRotation,
        startPulse,
        startShimmer,
        createStaggeredEntrance,

        // Theme animation config
        animations: theme.animations,

        // Convenience styles
        entranceStyle: {
            opacity: fadeAnim,
            transform: [
                { translateY: slideAnim },
                { scale: scaleAnim },
            ],
        },
        pulseStyle: {
            transform: [{ scale: pulseAnim }],
        },
        rotateStyle: {
            transform: [{ rotate: spin }],
        },
    };
};

/**
 * Hook for creating wave animations
 */
export const useWaveAnimations = (count) => {
    const { theme } = useContext(ThemeContext);
    const animations = theme.animations || {};
    const waveCount = count || animations.wave?.count || 3;

    const waveAnims = useRef(
        Array(waveCount)
            .fill(0)
            .map(() => new Animated.Value(0))
    ).current;

    useEffect(() => {
        if (!animations.wave?.enabled) return;

        waveAnims.forEach((anim, index) => {
            Animated.loop(
                Animated.timing(anim, {
                    toValue: 1,
                    duration: (animations.wave.duration || 4000) + index * 500,
                    useNativeDriver: true,
                })
            ).start();
        });
    }, [theme]);

    return waveAnims.map((anim, index) => {
        const scale = anim.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 2.5],
        });
        const opacity = anim.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0.4 - index * 0.1, 0.2 - index * 0.05, 0],
        });
        const color = animations.wave?.colors?.[index % (animations.wave?.colors?.length || 1)] || theme.primary;

        return {
            scale,
            opacity,
            color,
        };
    });
};

/**
 * Hook for creating particle animations
 */
export const useParticleAnimations = (count) => {
    const { theme } = useContext(ThemeContext);
    const animations = theme.animations || {};
    const particleCount = count || animations.particles?.count || 5;

    const particleAnims = useRef(
        Array(particleCount)
            .fill(0)
            .map(() => ({
                y: new Animated.Value(0),
                opacity: new Animated.Value(0),
            }))
    ).current;

    useEffect(() => {
        if (!animations.particles?.enabled) return;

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
    }, [theme]);

    return particleAnims.map((anim, index) => {
        const translateY = anim.y.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -800],
        });
        const color = animations.particles?.colors?.[index % (animations.particles?.colors?.length || 1)] || theme.primary;

        return {
            translateY,
            opacity: anim.opacity,
            color,
        };
    });
};

export default useThemeAnimations;
