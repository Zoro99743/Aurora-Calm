import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, useWindowDimensions, Platform } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import AuroraBackground from '../components/AuroraBackground';
import * as Haptics from 'expo-haptics';
import SuccessModal from '../components/SuccessModal';

const ThemeCard = ({ item, isSelected, onSelect, width, index, columnCount }) => {
    const scaleAnim = useRef(new Animated.Value(0.9)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(50)).current;

    useEffect(() => {
        // Staggered Entrance
        Animated.sequence([
            Animated.delay(index * 100),
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                }),
                Animated.spring(translateY, {
                    toValue: 0,
                    damping: 15,
                    stiffness: 100,
                    useNativeDriver: true,
                })
            ])
        ]).start();
    }, []);

    useEffect(() => {
        Animated.spring(scaleAnim, {
            toValue: isSelected ? 1.05 : 1,
            friction: 8,
            tension: 40,
            useNativeDriver: true,
        }).start();
    }, [isSelected]);

    const handlePress = () => {
        if (Platform.OS !== 'web') {
            Haptics.selectionAsync();
        }
        onSelect(item.id);
    };

    return (
        <Animated.View style={[
            styles.cardContainer,
            {
                width: width,
                opacity: fadeAnim,
                transform: [
                    { scale: scaleAnim },
                    { translateY: translateY }
                ]
            }
        ]}>
            <TouchableOpacity
                onPress={handlePress}
                activeOpacity={0.85}
                style={[
                    styles.card,
                    isSelected && styles.cardSelected,
                    {
                        shadowColor: item.colors[0],
                        shadowOpacity: isSelected ? 0.6 : 0.3,
                        shadowRadius: isSelected ? 15 : 8,
                    }
                ]}
            >
                <LinearGradient
                    colors={item.colors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradient}
                >
                    {/* Glassy Header Mockup */}
                    <View style={styles.mockHeader}>
                        <View style={styles.mockCircle} />
                        <View style={styles.mockLine} />
                    </View>

                    {isSelected && (
                        <View style={styles.activeBadgeContainer}>
                            <BlurView intensity={30} tint="light" style={styles.activeBadge}>
                                <Ionicons name="checkmark-circle" size={16} color="#FFF" />
                                <Text style={styles.activeText}>ACTIVE</Text>
                            </BlurView>
                        </View>
                    )}

                    <View style={styles.cardFooter}>
                        <BlurView intensity={20} tint="dark" style={styles.footerBlur}>
                            <Text style={styles.themeName} numberOfLines={1}>{item.name}</Text>
                        </BlurView>
                    </View>
                </LinearGradient>
            </TouchableOpacity>
        </Animated.View>
    );
};

const ThemeSelectionScreen = ({ navigation }) => {
    const { theme, setTheme, currentThemeName } = useTheme();
    const { width } = useWindowDimensions();
    const [successVisible, setSuccessVisible] = useState(false);

    // Responsive Columns
    const isDesktop = width > 768;
    const columns = isDesktop ? 4 : 2;
    const gap = 20;
    const padding = SIZES.padding + 10;
    const cardWidth = (width - (padding * 2) - (gap * (columns - 1))) / columns;

    const handleThemeSelect = (themeId) => {
        setTheme(themeId);
        setSuccessVisible(true);
    };

    const themes = [
        { id: 'zen_nature', name: 'Forest Calm', colors: ['#4A6741', '#2E4028'] },
        { id: 'sunset', name: 'Morning Warmth', colors: ['#FF512F', '#DD2476'] },
        { id: 'ocean_breath', name: 'Deep Ocean', colors: ['#2193b0', '#6dd5ed'] },
        { id: 'spotify', name: 'Midnight Zen', colors: ['#191414', '#1DB954'] },
        { id: 'cosmic_silence', name: 'Soft Lavender', colors: ['#aa4b6b', '#6b6b83', '#3b8d99'] },
        { id: 'default', name: 'Clean Slate', colors: ['#8E9EAB', '#eef2f3'] },
    ];

    return (
        <AuroraBackground style={styles.container}>
            <View style={{ height: 60 }} />

            <ScrollView
                contentContainerStyle={[styles.scrollContent, { paddingHorizontal: padding }]}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.headerContainer}>
                    <Text style={styles.title}>Visual Harmony</Text>
                    <View style={styles.divider} />
                    <Text style={styles.subtitle}>Select an atmosphere that resonates with your soul.</Text>
                </View>

                <View style={[styles.grid, { gap: gap }]}>
                    {themes.map((item, index) => (
                        <ThemeCard
                            key={item.id}
                            item={item}
                            index={index}
                            isSelected={currentThemeName === item.id}
                            onSelect={handleThemeSelect}
                            width={cardWidth}
                            columnCount={columns}
                        />
                    ))}
                </View>
            </ScrollView>

            <View style={styles.floatingFooter}>
                <TouchableOpacity
                    style={[styles.continueButton, { backgroundColor: theme.colors.primary }]}
                    onPress={() => navigation.replace('Main')}
                    activeOpacity={0.9}
                >
                    <Text style={styles.continueText}>Continue Journey</Text>
                    <Ionicons name="arrow-forward" size={20} color="#FFF" />
                </TouchableOpacity>
            </View>

            <SuccessModal
                visible={successVisible}
                message="Atmosphere Updated"
                onClose={() => setSuccessVisible(false)}
            />
        </AuroraBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 120,
    },
    headerContainer: {
        alignItems: 'center',
        marginBottom: 40,
        marginTop: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFFFFF',
        letterSpacing: 1,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    divider: {
        width: 40,
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: 2,
        marginVertical: 15,
    },
    subtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'center',
        lineHeight: 20,
        maxWidth: '80%',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
    },
    cardContainer: {
        aspectRatio: 0.75, // Taller cards (Portrait)
        marginBottom: 10,
    },
    card: {
        flex: 1,
        borderRadius: 24,
        overflow: 'hidden',
        elevation: 8,
        shadowOffset: { width: 0, height: 8 },
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
    },
    cardSelected: {
        borderColor: '#FFFFFF',
        borderWidth: 2,
    },
    gradient: {
        flex: 1,
        padding: 15,
        justifyContent: 'space-between',
    },
    mockHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        opacity: 0.5,
    },
    mockCircle: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#FFF',
        marginRight: 6,
    },
    mockLine: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#FFF',
    },
    activeBadgeContainer: {
        position: 'absolute',
        top: 15,
        right: 15,
    },
    activeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 20,
        overflow: 'hidden',
        gap: 6,
    },
    activeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    cardFooter: {
        borderRadius: 16,
        overflow: 'hidden',
    },
    footerBlur: {
        paddingVertical: 12,
        paddingHorizontal: 15,
        alignItems: 'center',
    },
    themeName: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFF',
        letterSpacing: 0.5,
    },
    floatingFooter: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    continueButton: {
        width: '100%',
        maxWidth: 350,
        height: 55,
        borderRadius: 30,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 10,
    },
    continueText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginRight: 10,
        letterSpacing: 1,
    }
});

export default ThemeSelectionScreen;

