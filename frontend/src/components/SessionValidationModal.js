import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

const SessionValidationModal = ({ visible, onClose, theme }) => {
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const shakeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            // Scale in animation
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 6,
                tension: 40,
                useNativeDriver: true,
            }).start();

            // Shake animation
            Animated.sequence([
                Animated.timing(shakeAnim, {
                    toValue: 10,
                    duration: 100,
                    useNativeDriver: true,
                }),
                Animated.timing(shakeAnim, {
                    toValue: -10,
                    duration: 100,
                    useNativeDriver: true,
                }),
                Animated.timing(shakeAnim, {
                    toValue: 10,
                    duration: 100,
                    useNativeDriver: true,
                }),
                Animated.timing(shakeAnim, {
                    toValue: 0,
                    duration: 100,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            scaleAnim.setValue(0);
        }
    }, [visible]);

    return (
        <Modal
            transparent
            visible={visible}
            animationType="fade"
            onRequestClose={onClose}
        >
            <BlurView intensity={90} style={styles.overlay}>
                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={onClose}
                >
                    <Animated.View
                        style={[
                            styles.modalContainer,
                            {
                                transform: [
                                    { scale: scaleAnim },
                                    { translateX: shakeAnim },
                                ],
                            },
                        ]}
                    >
                        <TouchableOpacity activeOpacity={1}>
                            <LinearGradient
                                colors={['rgba(255,255,255,0.95)', 'rgba(255,255,255,0.85)']}
                                style={styles.modalContent}
                            >
                                {/* Error Icon */}
                                <View style={styles.iconContainer}>
                                    <LinearGradient
                                        colors={['#ff6b6b', '#ee5a6f']}
                                        style={styles.iconGradient}
                                    >
                                        <Text style={styles.iconText}>⏱️</Text>
                                    </LinearGradient>
                                </View>

                                {/* Title */}
                                <Text style={styles.title}>Session Too Short</Text>

                                {/* Message */}
                                <Text style={styles.message}>
                                    Meditation sessions must be at least{' '}
                                    <Text style={styles.highlight}>1 minute</Text> to count
                                    towards your progress and earn rewards.
                                </Text>

                                {/* Info Box */}
                                <View style={styles.infoBox}>
                                    <Text style={styles.infoIcon}>💡</Text>
                                    <Text style={styles.infoText}>
                                        Longer sessions help you build better habits and earn more
                                        credits!
                                    </Text>
                                </View>

                                {/* Close Button */}
                                <TouchableOpacity
                                    style={styles.button}
                                    onPress={onClose}
                                    activeOpacity={0.8}
                                >
                                    <LinearGradient
                                        colors={[theme?.primary || '#7c4dff', theme?.secondary || '#9d4edd']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.buttonGradient}
                                    >
                                        <Text style={styles.buttonText}>Got It!</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </LinearGradient>
                        </TouchableOpacity>
                    </Animated.View>
                </TouchableOpacity>
            </BlurView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    backdrop: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    modalContainer: {
        width: width * 0.85,
        maxWidth: 400,
    },
    modalContent: {
        borderRadius: 24,
        padding: 28,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.3,
        shadowRadius: 30,
        elevation: 20,
    },
    iconContainer: {
        marginBottom: 20,
    },
    iconGradient: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#ff6b6b',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 10,
    },
    iconText: {
        fontSize: 40,
    },
    title: {
        fontSize: 26,
        fontWeight: '900',
        color: '#1a1a2e',
        marginBottom: 12,
        textAlign: 'center',
    },
    message: {
        fontSize: 16,
        lineHeight: 24,
        color: '#4a4a68',
        textAlign: 'center',
        marginBottom: 20,
        paddingHorizontal: 10,
    },
    highlight: {
        fontWeight: '800',
        color: '#ff6b6b',
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: 'rgba(124, 77, 255, 0.1)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(124, 77, 255, 0.2)',
    },
    infoIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    infoText: {
        flex: 1,
        fontSize: 14,
        lineHeight: 20,
        color: '#4a4a68',
        fontWeight: '600',
    },
    button: {
        width: '100%',
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#7c4dff',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    buttonGradient: {
        paddingVertical: 16,
        alignItems: 'center',
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
});

export default SessionValidationModal;
