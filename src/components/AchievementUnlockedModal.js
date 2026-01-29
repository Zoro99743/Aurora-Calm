import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Modal, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

const AchievementUnlockedModal = ({ visible, achievement, onClose }) => {
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const glowAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible && achievement) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            Animated.sequence([
                Animated.parallel([
                    Animated.spring(scaleAnim, {
                        toValue: 1,
                        tension: 50,
                        friction: 7,
                        useNativeDriver: true,
                    }),
                    Animated.timing(rotateAnim, {
                        toValue: 1,
                        duration: 800,
                        useNativeDriver: true,
                    }),
                ]),
                Animated.loop(
                    Animated.sequence([
                        Animated.timing(glowAnim, {
                            toValue: 1,
                            duration: 1000,
                            useNativeDriver: true,
                        }),
                        Animated.timing(glowAnim, {
                            toValue: 0,
                            duration: 1000,
                            useNativeDriver: true,
                        }),
                    ])
                ),
            ]).start();

            // Auto close after 3 seconds
            const timer = setTimeout(() => {
                handleClose();
            }, 3000);

            return () => clearTimeout(timer);
        } else {
            scaleAnim.setValue(0);
            rotateAnim.setValue(0);
            glowAnim.setValue(0);
        }
    }, [visible, achievement]);

    const handleClose = () => {
        Animated.timing(scaleAnim, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => {
            onClose();
        });
    };

    if (!achievement) return null;

    const rotate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    const glowOpacity = glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.5, 1],
    });

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            onRequestClose={handleClose}
        >
            <BlurView intensity={80} style={styles.container}>
                <Animated.View
                    style={[
                        styles.content,
                        {
                            transform: [{ scale: scaleAnim }],
                        },
                    ]}
                >
                    <LinearGradient
                        colors={['#FFD700', '#FFA500', '#FF8C00']}
                        style={styles.card}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        {/* Glow Effect */}
                        <Animated.View
                            style={[
                                styles.glowCircle,
                                {
                                    opacity: glowOpacity,
                                    transform: [{ rotate }],
                                },
                            ]}
                        />

                        {/* Achievement Icon */}
                        <View style={styles.iconContainer}>
                            <Animated.Text
                                style={[
                                    styles.achievementIcon,
                                    { transform: [{ rotate }] },
                                ]}
                            >
                                {achievement.icon}
                            </Animated.Text>
                        </View>

                        {/* Title */}
                        <Text style={styles.title}>Achievement Unlocked!</Text>

                        {/* Achievement Name */}
                        <Text style={styles.achievementTitle}>{achievement.title}</Text>

                        {/* Description */}
                        <Text style={styles.description}>{achievement.description}</Text>

                        {/* Points */}
                        <View style={styles.pointsContainer}>
                            <Ionicons name="star" size={20} color="#FFF" />
                            <Text style={styles.points}>+{achievement.points} Points</Text>
                        </View>

                        {/* Sparkles */}
                        <View style={styles.sparklesContainer}>
                            <Text style={styles.sparkle}>✨</Text>
                            <Text style={[styles.sparkle, styles.sparkle2]}>✨</Text>
                            <Text style={[styles.sparkle, styles.sparkle3]}>✨</Text>
                            <Text style={[styles.sparkle, styles.sparkle4]}>✨</Text>
                        </View>
                    </LinearGradient>
                </Animated.View>
            </BlurView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    content: {
        width: width - 60,
        maxWidth: 350,
    },
    card: {
        borderRadius: 24,
        padding: 30,
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
    },
    glowCircle: {
        position: 'absolute',
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        top: -50,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    achievementIcon: {
        fontSize: 60,
    },
    title: {
        fontSize: 16,
        color: '#FFF',
        fontWeight: '600',
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    achievementTitle: {
        fontSize: 24,
        color: '#FFF',
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        color: '#FFF',
        opacity: 0.9,
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 20,
    },
    pointsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    points: {
        fontSize: 18,
        color: '#FFF',
        fontWeight: 'bold',
        marginLeft: 8,
    },
    sparklesContainer: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    sparkle: {
        position: 'absolute',
        fontSize: 24,
    },
    sparkle2: {
        top: 30,
        right: 20,
    },
    sparkle3: {
        bottom: 40,
        left: 30,
    },
    sparkle4: {
        top: 50,
        left: 20,
    },
});

export default AchievementUnlockedModal;
