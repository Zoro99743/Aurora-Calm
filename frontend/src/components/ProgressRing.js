import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import Svg, { Circle, G, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/**
 * Circular Progress Ring Component
 * Shows progress as a circular ring with percentage in center
 * Enhanced with glow and rotation effects
 * 
 * @param {Object} props
 * @param {number} props.progress - Progress value (0 to 1)
 * @param {number} props.size - Diameter of the circle
 * @param {number} props.strokeWidth - Width of the progress ring
 * @param {string} props.color - Color of the progress ring
 * @param {string} props.backgroundColor - Color of the background ring
 * @param {boolean} props.showPercentage - Whether to show percentage text
 * @param {string} props.label - Optional label below percentage
 */
const ProgressRing = ({
    progress = 0,
    size = 120,
    strokeWidth = 10,
    color = '#7cb342',
    backgroundColor = 'rgba(255, 255, 255, 0.1)',
    showPercentage = true,
    label = '',
    animate = true,
}) => {
    const animatedValue = useRef(new Animated.Value(0)).current;
    const glowAnim = useRef(new Animated.Value(0)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const circleRef = useRef();

    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;

    useEffect(() => {
        if (animate) {
            Animated.timing(animatedValue, {
                toValue: progress,
                duration: 1200,
                easing: Easing.bezier(0.4, 0.0, 0.2, 1),
                useNativeDriver: true,
            }).start();

            // Pulsing glow effect
            Animated.loop(
                Animated.sequence([
                    Animated.timing(glowAnim, {
                        toValue: 1,
                        duration: 1500,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    Animated.timing(glowAnim, {
                        toValue: 0,
                        duration: 1500,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                ])
            ).start();

            // Slow rotation
            Animated.loop(
                Animated.timing(rotateAnim, {
                    toValue: 1,
                    duration: 8000,
                    easing: Easing.linear,
                    useNativeDriver: true,
                })
            ).start();
        } else {
            animatedValue.setValue(progress);
        }
    }, [progress, animate]);

    useEffect(() => {
        const listener = animatedValue.addListener((v) => {
            if (circleRef.current) {
                const strokeDashoffset = circumference - (circumference * v.value);
                circleRef.current.setNativeProps({
                    strokeDashoffset,
                });
            }
        });

        return () => {
            animatedValue.removeListener(listener);
        };
    }, [circumference]);

    const percentage = Math.round(progress * 100);

    const glowOpacity = glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.3, 0.8],
    });

    const rotation = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <Animated.View style={{ transform: [{ rotate: rotation }] }}>
                <Svg width={size} height={size}>
                    <Defs>
                        <SvgLinearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <Stop offset="0%" stopColor={color} stopOpacity="1" />
                            <Stop offset="100%" stopColor={color} stopOpacity="0.7" />
                        </SvgLinearGradient>
                    </Defs>
                    <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
                        {/* Background Circle */}
                        <Circle
                            cx={size / 2}
                            cy={size / 2}
                            r={radius}
                            stroke={backgroundColor}
                            strokeWidth={strokeWidth}
                            fill="transparent"
                        />
                        {/* Progress Circle */}
                        <AnimatedCircle
                            ref={circleRef}
                            cx={size / 2}
                            cy={size / 2}
                            r={radius}
                            stroke="url(#progressGradient)"
                            strokeWidth={strokeWidth}
                            fill="transparent"
                            strokeDasharray={`${circumference} ${circumference}`}
                            strokeDashoffset={circumference}
                            strokeLinecap="round"
                        />
                    </G>
                </Svg>
            </Animated.View>

            {/* Glow Effect */}
            <Animated.View
                style={[
                    styles.glow,
                    {
                        width: size + 20,
                        height: size + 20,
                        borderRadius: (size + 20) / 2,
                        backgroundColor: color + '40',
                        opacity: glowOpacity,
                    },
                ]}
            />

            {/* Center Text */}
            {showPercentage && (
                <View style={styles.textContainer}>
                    <Text style={[styles.percentage, { color }]}>{percentage}%</Text>
                    {label && <Text style={styles.label}>{label}</Text>}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    glow: {
        position: 'absolute',
        zIndex: -1,
    },
    textContainer: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    percentage: {
        fontSize: 28,
        fontWeight: '700',
        fontVariant: ['tabular-nums'],
    },
    label: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.7)',
        marginTop: 2,
    },
});

export default ProgressRing;
