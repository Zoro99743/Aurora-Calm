import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const PremiumBadge = ({ size = 'medium', style }) => {
    const sizes = {
        small: { container: 60, icon: 16, text: 10 },
        medium: { container: 80, icon: 20, text: 12 },
        large: { container: 100, icon: 24, text: 14 },
    };

    const currentSize = sizes[size] || sizes.medium;

    return (
        <LinearGradient
            colors={['#FFD700', '#FFA500', '#FF8C00']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
                styles.badge,
                {
                    width: currentSize.container,
                    height: currentSize.container
                },
                style
            ]}
        >
            <Ionicons name="diamond" size={currentSize.icon} color="#FFF" />
            <Text style={[styles.text, { fontSize: currentSize.text }]}>PREMIUM</Text>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    badge: {
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 8,
        shadowColor: '#FFD700',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    text: {
        color: '#FFF',
        fontWeight: 'bold',
        marginTop: 4,
        letterSpacing: 0.5,
    },
});

export default PremiumBadge;
