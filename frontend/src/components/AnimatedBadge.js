import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

/**
 * Animated Badge Component
 * Shows a rank badge with shimmer animation effect
 * 
 * @param {Object} props
 * @param {string} props.icon - Emoji icon for the badge
 * @param {string} props.name - Rank name
 * @param {string} props.description - Rank description
 * @param {Array} props.gradient - Array of gradient colors
 * @param {boolean} props.animate - Whether to show entrance animation
 */
const AnimatedBadge = ({
    icon,
    name,
    description,
    gradient,
    animate = true,
    size = 'medium' // 'small', 'medium', 'large'
}) => {
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const shimmerAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (animate) {
            // Entrance animation
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    friction: 8,
                    tension: 40,
                    useNativeDriver: true,
                }),
                Animated.timing(rotateAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ]).start();

            // Continuous shimmer effect
            Animated.loop(
                Animated.sequence([
                    Animated.timing(shimmerAnim, {
                        toValue: 1,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(shimmerAnim, {
                        toValue: 0,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        } else {
            scaleAnim.setValue(1);
            rotateAnim.setValue(1);
        }
    }, [animate]);

    const rotate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    const shimmerOpacity = shimmerAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.3, 1],
    });

    const sizes = {
        small: { container: 80, icon: 32, name: 12, desc: 8 },
        medium: { container: 120, icon: 48, name: 16, desc: 10 },
        large: { container: 160, icon: 64, name: 20, desc: 12 },
    };

    const currentSize = sizes[size];

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    transform: [{ scale: scaleAnim }, { rotate }],
                    width: currentSize.container,
                    height: currentSize.container,
                },
            ]}
        >
            <LinearGradient
                colors={gradient}
                style={styles.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <Animated.View style={[styles.content, { opacity: shimmerOpacity }]}>
                    <Text style={[styles.icon, { fontSize: currentSize.icon }]}>{icon}</Text>
                    <Text style={[styles.name, { fontSize: currentSize.name }]}>{name}</Text>
                    {description && (
                        <Text style={[styles.description, { fontSize: currentSize.desc }]}>
                            {description}
                        </Text>
                    )}
                </Animated.View>
            </LinearGradient>

            {/* Glow effect */}
            <Animated.View
                style={[
                    styles.glow,
                    {
                        opacity: shimmerAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.2, 0.6],
                        }),
                    },
                ]}
            />
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 100,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    gradient: {
        width: '100%',
        height: '100%',
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    icon: {
        marginBottom: 4,
    },
    name: {
        color: '#fff',
        fontWeight: '700',
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    description: {
        color: 'rgba(255, 255, 255, 0.9)',
        textAlign: 'center',
        marginTop: 2,
    },
    glow: {
        position: 'absolute',
        top: -10,
        left: -10,
        right: -10,
        bottom: -10,
        borderRadius: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        zIndex: -1,
    },
});

export default AnimatedBadge;
