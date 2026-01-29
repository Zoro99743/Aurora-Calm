import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { SIZES } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
    const { theme } = useTheme();

    return (
        <ScreenWrapper style={[styles.container, { backgroundColor: '#000000' }]}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <Image
                            source={require('../assets/logo.jpg')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>
                    <Text style={styles.title}>Aurora Calm</Text>
                    <Text style={styles.subtitle}>
                        Find your inner peace through meditation and yoga.
                    </Text>
                </View>

                <View style={styles.cardContainer}>
                    <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>Start your journey</Text>
                        <Text style={styles.cardText}>
                            Join our community to access premium meditation sessions, yoga classes, and more.
                        </Text>

                        <View style={styles.footer}>
                            <TouchableOpacity
                                style={styles.buttonContainer}
                                onPress={() => navigation.navigate('Login')}
                            >
                                <LinearGradient
                                    colors={['#1DB954', '#191414']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.button}
                                >
                                    <Text style={styles.buttonText}>Sign In</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.button, styles.outlineButton]}
                                onPress={() => navigation.navigate('SignUp')}
                            >
                                <Text style={styles.outlineButtonText}>Create Account</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        padding: SIZES.padding,
        paddingTop: SIZES.padding * 4,
        paddingBottom: SIZES.padding * 2,
    },
    header: {
        alignItems: 'center',
    },
    logoContainer: {
        width: 260,
        height: 260,
        marginBottom: SIZES.medium,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: '100%',
        height: '100%',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: SIZES.base,
        textAlign: 'center',
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        color: '#B3B3B3',
        maxWidth: '80%',
        lineHeight: 24,
    },
    cardContainer: {
        width: '100%',
    },
    cardContent: {
        padding: SIZES.padding,
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: SIZES.base,
        textAlign: 'center',
    },
    cardText: {
        fontSize: 14,
        color: '#B3B3B3',
        textAlign: 'center',
        marginBottom: SIZES.large * 1.5,
        lineHeight: 22,
    },
    footer: {
        gap: SIZES.medium,
        width: '100%',
        alignItems: 'center',
    },
    buttonContainer: {
        borderRadius: 30,
        overflow: 'hidden',
        width: '100%',
        maxWidth: 350,
    },
    button: {
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        maxWidth: 350,
    },
    outlineButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#1DB954',
        borderRadius: 30,
        width: '100%',
        maxWidth: 350,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    outlineButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
});

export default WelcomeScreen;
