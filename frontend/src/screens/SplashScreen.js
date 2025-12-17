import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ onFinish }) => {
    // Animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.3)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const shimmerAnim = useRef(new Animated.Value(0)).current;
    const waveAnim1 = useRef(new Animated.Value(0)).current;
    const waveAnim2 = useRef(new Animated.Value(0)).current;
    const waveAnim3 = useRef(new Animated.Value(0)).current;
    const textSlideAnim = useRef(new Animated.Value(50)).current;
    const textFadeAnim = useRef(new Animated.Value(0)).current;
    const particleAnim1 = useRef(new Animated.Value(0)).current;
    const particleAnim2 = useRef(new Animated.Value(0)).current;
    const particleAnim3 = useRef(new Animated.Value(0)).current;

    // Spotify-style wave bars (8 bars)
    const waveBar1 = useRef(new Animated.Value(0.3)).current;
    const waveBar2 = useRef(new Animated.Value(0.5)).current;
    const waveBar3 = useRef(new Animated.Value(0.7)).current;
    const waveBar4 = useRef(new Animated.Value(0.9)).current;
    const waveBar5 = useRef(new Animated.Value(0.8)).current;
    const waveBar6 = useRef(new Animated.Value(0.6)).current;
    const waveBar7 = useRef(new Animated.Value(0.4)).current;
    const waveBar8 = useRef(new Animated.Value(0.5)).current;

    useEffect(() => {
        // Main logo entrance animation
        Animated.sequence([
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    friction: 4,
                    tension: 40,
                    useNativeDriver: true,
                }),
            ]),
            Animated.delay(200),
            // Text entrance
            Animated.parallel([
                Animated.spring(textSlideAnim, {
                    toValue: 0,
                    friction: 8,
                    tension: 40,
                    useNativeDriver: true,
                }),
                Animated.timing(textFadeAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();

        // Continuous rotation animation
        Animated.loop(
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: 30000,
                useNativeDriver: true,
            })
        ).start();

        // Pulsing animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.15,
                    duration: 1500,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1500,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Shimmer effect
        Animated.loop(
            Animated.timing(shimmerAnim, {
                toValue: 1,
                duration: 2000,
                useNativeDriver: true,
            })
        ).start();

        // Wave animations
        Animated.loop(
            Animated.timing(waveAnim1, {
                toValue: 1,
                duration: 3000,
                useNativeDriver: true,
            })
        ).start();

        Animated.loop(
            Animated.timing(waveAnim2, {
                toValue: 1,
                duration: 3500,
                useNativeDriver: true,
            })
        ).start();

        Animated.loop(
            Animated.timing(waveAnim3, {
                toValue: 1,
                duration: 4000,
                useNativeDriver: true,
            })
        ).start();

        // Particle animations
        Animated.loop(
            Animated.sequence([
                Animated.timing(particleAnim1, {
                    toValue: 1,
                    duration: 4000,
                    useNativeDriver: true,
                }),
                Animated.timing(particleAnim1, {
                    toValue: 0,
                    duration: 0,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        Animated.loop(
            Animated.sequence([
                Animated.delay(500),
                Animated.timing(particleAnim2, {
                    toValue: 1,
                    duration: 4500,
                    useNativeDriver: true,
                }),
                Animated.timing(particleAnim2, {
                    toValue: 0,
                    duration: 0,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        Animated.loop(
            Animated.sequence([
                Animated.delay(1000),
                Animated.timing(particleAnim3, {
                    toValue: 1,
                    duration: 5000,
                    useNativeDriver: true,
                }),
                Animated.timing(particleAnim3, {
                    toValue: 0,
                    duration: 0,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Spotify Wave Bar Animations
        const createWaveAnimation = (animValue, duration, delay = 0) => {
            Animated.loop(
                Animated.sequence([
                    Animated.delay(delay),
                    Animated.timing(animValue, {
                        toValue: 1,
                        duration: duration,
                        useNativeDriver: true,
                    }),
                    Animated.timing(animValue, {
                        toValue: 0.2,
                        duration: duration,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        };

        // Start wave animations with different speeds
        createWaveAnimation(waveBar1, 400, 0);
        createWaveAnimation(waveBar2, 500, 50);
        createWaveAnimation(waveBar3, 450, 100);
        createWaveAnimation(waveBar4, 600, 150);
        createWaveAnimation(waveBar5, 550, 200);
        createWaveAnimation(waveBar6, 480, 250);
        createWaveAnimation(waveBar7, 520, 300);
        createWaveAnimation(waveBar8, 470, 350);


        // Auto-dismiss after 4 seconds
        const timer = setTimeout(() => {
            if (onFinish) onFinish();
        }, 4000);

        return () => clearTimeout(timer);
    }, []);

    const spin = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    const shimmerTranslate = shimmerAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-width, width],
    });

    const wave1Scale = waveAnim1.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 2.5],
    });

    const wave1Opacity = waveAnim1.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.6, 0.3, 0],
    });

    const wave2Scale = waveAnim2.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 2.5],
    });

    const wave2Opacity = waveAnim2.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.5, 0.25, 0],
    });

    const wave3Scale = waveAnim3.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 2.5],
    });

    const wave3Opacity = waveAnim3.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.4, 0.2, 0],
    });

    const particle1Y = particleAnim1.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -height * 0.8],
    });

    const particle1Opacity = particleAnim1.interpolate({
        inputRange: [0, 0.3, 0.7, 1],
        outputRange: [0, 1, 1, 0],
    });

    const particle2Y = particleAnim2.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -height * 0.75],
    });

    const particle2Opacity = particleAnim2.interpolate({
        inputRange: [0, 0.3, 0.7, 1],
        outputRange: [0, 1, 1, 0],
    });

    const particle3Y = particleAnim3.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -height * 0.85],
    });

    const particle3Opacity = particleAnim3.interpolate({
        inputRange: [0, 0.3, 0.7, 1],
        outputRange: [0, 1, 1, 0],
    });

    return (
        <View style={styles.container}>
            {/* Dark Rich Gradient Background */}
            <LinearGradient
                colors={['#0a0e27', '#16213e', '#1a1a2e', '#0f0f23']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                {/* Animated Waves */}
                <Animated.View
                    style={[
                        styles.wave,
                        {
                            transform: [{ scale: wave1Scale }],
                            opacity: wave1Opacity,
                        },
                    ]}
                />
                <Animated.View
                    style={[
                        styles.wave,
                        styles.wave2,
                        {
                            transform: [{ scale: wave2Scale }],
                            opacity: wave2Opacity,
                        },
                    ]}
                />
                <Animated.View
                    style={[
                        styles.wave,
                        styles.wave3,
                        {
                            transform: [{ scale: wave3Scale }],
                            opacity: wave3Opacity,
                        },
                    ]}
                />

                {/* Floating Particles */}
                <Animated.View
                    style={[
                        styles.particle,
                        {
                            left: '20%',
                            transform: [{ translateY: particle1Y }],
                            opacity: particle1Opacity,
                        },
                    ]}
                />
                <Animated.View
                    style={[
                        styles.particle,
                        styles.particle2,
                        {
                            left: '50%',
                            transform: [{ translateY: particle2Y }],
                            opacity: particle2Opacity,
                        },
                    ]}
                />
                <Animated.View
                    style={[
                        styles.particle,
                        styles.particle3,
                        {
                            left: '80%',
                            transform: [{ translateY: particle3Y }],
                            opacity: particle3Opacity,
                        },
                    ]}
                />

                {/* Logo Container */}
                <Animated.View
                    style={[
                        styles.logoContainer,
                        {
                            opacity: fadeAnim,
                            transform: [{ scale: scaleAnim }, { rotate: spin }],
                        },
                    ]}
                >
                    {/* Outer Glow Ring */}
                    <Animated.View
                        style={[
                            styles.glowRing,
                            {
                                transform: [{ scale: pulseAnim }],
                            },
                        ]}
                    >
                        <LinearGradient
                            colors={['#b794f6', '#9d4edd', '#7209b7', '#b794f6']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.glowGradient}
                        />
                    </Animated.View>

                    {/* Your Light House Production Logo */}
                    <View style={styles.logoImageContainer}>
                        <Image
                            source={require('../../assets/lighthouse-logo.png')}
                            style={styles.logoImage}
                            resizeMode="contain"
                        />
                    </View>

                    {/* Shimmer Effect */}
                    <Animated.View
                        style={[
                            styles.shimmer,
                            {
                                transform: [{ translateX: shimmerTranslate }],
                            },
                        ]}
                    />
                </Animated.View>

                {/* Spotify-Style Wave Bars */}
                <Animated.View
                    style={[
                        styles.waveBarsContainer,
                        {
                            opacity: fadeAnim,
                        }
                    ]}
                >
                    <Animated.View style={[styles.waveBar, {
                        transform: [{ scaleY: waveBar1 }],
                        backgroundColor: '#b794f6'
                    }]} />
                    <Animated.View style={[styles.waveBar, {
                        transform: [{ scaleY: waveBar2 }],
                        backgroundColor: '#9d4edd'
                    }]} />
                    <Animated.View style={[styles.waveBar, {
                        transform: [{ scaleY: waveBar3 }],
                        backgroundColor: '#7209b7'
                    }]} />
                    <Animated.View style={[styles.waveBar, {
                        transform: [{ scaleY: waveBar4 }],
                        backgroundColor: '#b794f6'
                    }]} />
                    <Animated.View style={[styles.waveBar, {
                        transform: [{ scaleY: waveBar5 }],
                        backgroundColor: '#9d4edd'
                    }]} />
                    <Animated.View style={[styles.waveBar, {
                        transform: [{ scaleY: waveBar6 }],
                        backgroundColor: '#7209b7'
                    }]} />
                    <Animated.View style={[styles.waveBar, {
                        transform: [{ scaleY: waveBar7 }],
                        backgroundColor: '#b794f6'
                    }]} />
                    <Animated.View style={[styles.waveBar, {
                        transform: [{ scaleY: waveBar8 }],
                        backgroundColor: '#9d4edd'
                    }]} />
                </Animated.View>


                {/* Company Name */}
                <Animated.View
                    style={[
                        styles.textContainer,
                        {
                            opacity: textFadeAnim,
                            transform: [{ translateY: textSlideAnim }],
                        },
                    ]}
                >
                    <View style={styles.textGradientContainer}>
                        <Text style={styles.companyName}>LIGHT HOUSE</Text>
                    </View>
                    <Text style={styles.productionText}>PRODUCTION</Text>
                    <View style={styles.divider} />
                    <Text style={styles.tagline}>Guiding Your Digital Journey</Text>
                </Animated.View>

                {/* Loading Indicator */}
                <Animated.View
                    style={[
                        styles.loadingContainer,
                        {
                            opacity: textFadeAnim,
                        },
                    ]}
                >
                    <View style={styles.loadingBar}>
                        <Animated.View
                            style={[
                                styles.loadingProgress,
                                {
                                    transform: [{ translateX: shimmerTranslate }],
                                },
                            ]}
                        />
                    </View>
                    <Text style={styles.loadingText}>Loading your experience...</Text>
                </Animated.View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    wave: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: '#4dd0e1',
        top: '50%',
        left: '50%',
        marginLeft: -150,
        marginTop: -150,
    },
    wave2: {
        backgroundColor: '#00bcd4',
    },
    wave3: {
        backgroundColor: '#26c6da',
    },
    particle: {
        position: 'absolute',
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#4dd0e1',
        bottom: 0,
    },
    particle2: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#00bcd4',
    },
    particle3: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#26c6da',
    },
    logoContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 60,
    },
    glowRing: {
        position: 'absolute',
        width: 280,
        height: 280,
        borderRadius: 140,
        overflow: 'hidden',
    },
    glowGradient: {
        flex: 1,
        opacity: 0.3,
    },
    logoImageContainer: {
        width: 240,
        height: 240,
        borderRadius: 120,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 4,
        borderColor: 'rgba(183, 148, 246, 0.6)',
        shadowColor: '#b794f6',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 30,
        elevation: 20,
    },
    logoImage: {
        width: '95%',
        height: '95%',
        borderRadius: 114,
    },
    shimmer: {
        position: 'absolute',
        width: 100,
        height: 280,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        transform: [{ skewX: '-20deg' }],
    },
    textContainer: {
        alignItems: 'center',
        marginTop: 20,
    },
    textGradientContainer: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    companyName: {
        fontSize: 42,
        fontWeight: '900',
        letterSpacing: 4,
        color: '#1a1a2e',
        textShadowColor: 'rgba(183, 148, 246, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    productionText: {
        fontSize: 20,
        fontWeight: '700',
        letterSpacing: 8,
        color: '#ffffff',
        marginTop: 12,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    divider: {
        width: 100,
        height: 3,
        backgroundColor: '#b794f6',
        marginVertical: 16,
        borderRadius: 2,
        shadowColor: '#b794f6',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 8,
    },
    tagline: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
        letterSpacing: 1,
        fontStyle: 'italic',
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    loadingContainer: {
        position: 'absolute',
        bottom: 80,
        alignItems: 'center',
        width: '100%',
    },
    loadingBar: {
        width: 200,
        height: 4,
        backgroundColor: 'rgba(183, 148, 246, 0.3)',
        borderRadius: 2,
        overflow: 'hidden',
        marginBottom: 12,
    },
    loadingProgress: {
        width: 100,
        height: '100%',
        backgroundColor: '#b794f6',
        borderRadius: 2,
        shadowColor: '#b794f6',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
    },
    loadingText: {
        fontSize: 14,
        color: '#ffffff',
        fontWeight: '600',
        letterSpacing: 0.5,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    waveBarsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 60,
        gap: 6,
        marginTop: 20,
    },
    waveBar: {
        width: 6,
        height: 50,
        borderRadius: 3,
        shadowColor: '#b794f6',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 8,
        elevation: 5,
    },
});

export default SplashScreen;
