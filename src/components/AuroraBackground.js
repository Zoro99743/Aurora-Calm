import React, { useEffect, useRef } from 'react';
import { StyleSheet, Animated, Dimensions, View, Easing, TouchableOpacity, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const AuroraBackground = ({ children, style, showBackButton = true }) => {
    const { theme } = useTheme();
    const navigation = useNavigation();
    const canGoBack = navigation.canGoBack();

    // Animation Values
    const moveAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Movement Animation (Looping)
        Animated.loop(
            Animated.sequence([
                Animated.timing(moveAnim, {
                    toValue: 1,
                    duration: 15000,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: false, // Transform needs false for some properties or complex interpolations
                }),
                Animated.timing(moveAnim, {
                    toValue: 0,
                    duration: 15000,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: false,
                }),
            ])
        ).start();

        // Pulse Animation (Breathing)
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 4000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: false,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 0,
                    duration: 4000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: false,
                }),
            ])
        ).start();
    }, []);

    // Interpolations
    const translateX1 = moveAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -width * 0.3],
    });

    const translateY1 = moveAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -height * 0.1],
    });

    const translateX2 = moveAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-width * 0.2, 0],
    });

    const scale1 = pulseAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 1.1],
    });

    const opacity1 = pulseAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [theme.dark ? 0.4 : 0.2, theme.dark ? 0.6 : 0.3],
    });

    // Dynamic colors based on theme
    const bgColors = theme.dark
        ? [theme.colors.background, '#050505']
        : [theme.colors.background, '#F0F0F0'];

    const auroraColor1 = theme.colors.primary;
    const auroraColor2 = theme.colors.secondary;
    const auroraColor3 = theme.colors.accent || theme.colors.primary;

    return (
        <View style={[styles.container, style]}>
            {/* Base Background Layer */}
            <LinearGradient
                colors={bgColors}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />

            {/* Aurora Layer 1 - Primary Color */}
            <Animated.View
                style={[
                    StyleSheet.absoluteFill,
                    {
                        opacity: opacity1,
                        transform: [
                            { translateX: translateX1 },
                            { translateY: translateY1 },
                            { scale: scale1 }
                        ],
                        width: width * 1.5,
                        height: height * 1.5,
                    },
                ]}
            >
                <LinearGradient
                    colors={[auroraColor1, 'transparent']}
                    style={{ flex: 1 }}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    locations={[0, 0.8]}
                />
            </Animated.View>

            {/* Aurora Layer 2 - Secondary Color (Reverse Motion) */}
            <Animated.View
                style={[
                    StyleSheet.absoluteFill,
                    {
                        opacity: theme.dark ? 0.3 : 0.15,
                        transform: [
                            { translateX: translateX2 },
                            { scale: scale1 } // Sync pulse
                        ],
                        width: width * 1.5,
                        height: height * 1.5,
                        top: height * 0.2,
                        left: -width * 0.2,
                    },
                ]}
            >
                <LinearGradient
                    colors={['transparent', auroraColor2]}
                    style={{ flex: 1 }}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    locations={[0.2, 1]}
                />
            </Animated.View>

            {/* Aurora Layer 3 - Accent/Glow (Subtle) */}
            <Animated.View
                style={[
                    StyleSheet.absoluteFill,
                    {
                        opacity: theme.dark ? 0.2 : 0.1,
                        transform: [
                            { translateX: translateX1 }, // Follows layer 1 but offset
                            { translateY: Animated.multiply(translateY1, -1) }
                        ],
                        width: width * 1.2,
                        height: height * 1.2,
                        top: height * 0.4,
                        left: width * 0.1,
                    },
                ]}
            >
                <LinearGradient
                    colors={['transparent', auroraColor3, 'transparent']}
                    style={{ flex: 1 }}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                />
            </Animated.View>

            {/* Content Layer */}
            <View style={{ flex: 1, zIndex: 1 }}>
                <SafeAreaView style={{ flex: 1 }}>
                    {children}
                </SafeAreaView>

                {/* Global Back Button */}
                {showBackButton && canGoBack && (
                    <TouchableOpacity
                        style={[styles.backButton, { backgroundColor: 'rgba(255,255,255,0.1)' }]}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="arrow-back" size={20} color="#FFF" />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        overflow: 'hidden',
        backgroundColor: '#000', // Fallback
    },
    backButton: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 60 : 40, // Increased top for Aurora feel
        left: 20,
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        zIndex: 999,
    },
});

export default AuroraBackground;
