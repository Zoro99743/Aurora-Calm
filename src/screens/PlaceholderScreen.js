import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';

const PlaceholderScreen = ({ route }) => {
    const { theme } = useTheme();
    const title = route.name;

    return (
        <ScreenWrapper style={styles.container}>
            <View style={styles.content}>
                <Text style={[styles.text, { color: theme.colors.text }]}>{title} Screen</Text>
                <Text style={[styles.subtext, { color: theme.colors.text }]}>Coming Soon</Text>
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    subtext: {
        marginTop: 10,
        opacity: 0.6,
    },
});

export default PlaceholderScreen;
