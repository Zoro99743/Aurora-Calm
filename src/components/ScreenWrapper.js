import React from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const ScreenWrapper = ({ children, style, showBackButton = true }) => {
    const { theme } = useTheme();
    const navigation = useNavigation();

    // Use background and surface colors for a subtle gradient that matches the theme
    // If they are the same, it will look flat, which is fine.
    // We can also add a fallback or slight adjustment if needed.
    const gradientColors = [theme.colors.background, theme.colors.surface];

    const canGoBack = navigation.canGoBack();

    return (
        <LinearGradient
            colors={gradientColors}
            style={styles.container}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
            <SafeAreaView style={[styles.safeArea, style]}>
                {children}

                {/* Global Back Button */}
                {showBackButton && canGoBack && (
                    <TouchableOpacity
                        style={[styles.backButton, { backgroundColor: theme.colors.surface }]}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                )}
            </SafeAreaView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        position: 'relative',
    },
    backButton: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 10 : 20, // Adjust based on SafeArea
        left: 20,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        zIndex: 999,
    }
});

export default ScreenWrapper;
