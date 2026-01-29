import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Image, ImageBackground, useWindowDimensions } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useSession } from '../context/SessionContext';
import ScreenWrapper from '../components/ScreenWrapper';
import Avatar from '../components/avatar/Avatar';
import { SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import AuroraBackground from '../components/AuroraBackground';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

const COLOR_OPTIONS = {
    skin: ['#FFD1AA', '#E8BEAC', '#D4AA99', '#C68642', '#8D5524', '#523420'],
    hair: ['#4A3228', '#2C222B', '#B55239', '#E6CEA8', '#A7856A', '#090806', '#C0C0C0'],
    shirt: ['#6C63FF', '#FF6584', '#38B6FF', '#7BC043', '#F4A261', '#264653']
};

const THEMED_COLLECTIONS = {
    free: [
        { id: 'serene', name: 'Serene', color: '#A8DADC', source: require('../../assets/avatars/serene.png'), type: 'free' },
        { id: 'aurora', name: 'Aurora', color: '#6EE7B7', source: require('../../assets/avatars/aurora.png'), type: 'free' },
    ],
    premium: [
        { id: 'moksha', name: 'Moksha', color: '#FFD166', source: require('../../assets/avatars/moksha.png'), type: 'premium' },
        { id: 'focus', name: 'Focus', color: '#94A3B8', source: require('../../assets/avatars/focus.png'), type: 'premium' },
    ],
    special: [
        { id: 'echo', name: 'Echo (Kids)', color: '#FDE68A', source: require('../../assets/avatars/echo.png'), type: 'kids' },
        { id: 'sleep', name: 'Sleep', color: '#BFD7ED', source: require('../../assets/avatars/sleep.png'), type: 'sleep', pointsRequired: 500 },
    ]
};

const STYLE_OPTIONS = {
    hair: [
        { id: 'bowl', name: 'Bowl' },
        { id: 'spiky', name: 'Spiky' },
        { id: 'bun', name: 'Bun' },
        { id: 'long', name: 'Long' },
        { id: 'bald', name: 'Bald' }
    ],
    eyes: [
        { id: 'dots', name: 'Dots' },
        { id: 'closed', name: 'Zen' },
        { id: 'happy', name: 'Happy' }
    ],
    mouth: [
        { id: 'smile', name: 'Smile' },
        { id: 'neutral', name: 'Calm' },
        { id: 'om', name: 'OM' }
    ]
};

const AvatarEditorScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { width, height } = useWindowDimensions();
    const { updateAvatar, isPremium, currentAvatar } = useAuth();
    const { stats } = useSession();
    const [avatarType, setAvatarType] = useState('themed');
    const [avatarConfig, setAvatarConfig] = useState(currentAvatar || {
        skinColor: COLOR_OPTIONS.skin[0],
        hairColor: COLOR_OPTIONS.hair[0],
        shirtColor: COLOR_OPTIONS.shirt[0],
        hairStyle: 'bowl',
        eyesStyle: 'dots',
        mouthStyle: 'smile',
        source: null,
        id: 'custom'
    });

    const [activeCategory, setActiveCategory] = useState('skin');

    useEffect(() => {
        if (avatarType === 'themed' && avatarConfig.id === 'custom') {
            const defaultAvatar = THEMED_COLLECTIONS.free[0];
            setAvatarConfig(prev => ({
                ...prev,
                source: defaultAvatar.source,
                id: defaultAvatar.id,
                name: defaultAvatar.name
            }));
        }
    }, [avatarType]);

    const handleSave = async () => {
        const success = await updateAvatar(avatarConfig);
        if (success) {
            navigation.goBack();
        }
    };

    const updateConfig = (key, value) => {
        setAvatarConfig(prev => ({ ...prev, [key]: value, source: null, id: 'custom' }));
    };

    const selectThemedAvatar = (avatar) => {
        if (avatar.type === 'premium' && !isPremium) {
            alert('Premium Feature: Please upgrade your serenity level to unlock this avatar! ✨');
            return;
        }
        if (avatar.pointsRequired && stats.points < avatar.pointsRequired) {
            alert(`Locked: earn ${avatar.pointsRequired} points to unlock this avatar! (Current: ${stats.points})`);
            return;
        }
        setAvatarConfig({
            ...avatarConfig,
            source: avatar.source,
            id: avatar.id
        });
    };

    const renderColorOptions = (category, configKey) => (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsScroll}>
            {COLOR_OPTIONS[category].map((color, index) => (
                <TouchableOpacity
                    key={index}
                    style={[
                        styles.colorOption,
                        { backgroundColor: color },
                        avatarConfig[configKey] === color && styles.selectedOption
                    ]}
                    onPress={() => updateConfig(configKey, color)}
                >
                    {avatarConfig[configKey] === color && (
                        <Ionicons name="checkmark" size={20} color="#FFF" />
                    )}
                </TouchableOpacity>
            ))}
        </ScrollView>
    );

    const renderStyleOptions = (category, configKey) => (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsScroll}>
            {STYLE_OPTIONS[category].map((item) => (
                <TouchableOpacity
                    key={item.id}
                    style={[
                        styles.styleOption,
                        { backgroundColor: theme.colors.surface + '80' },
                        avatarConfig[configKey] === item.id && styles.selectedStyleOption
                    ]}
                    onPress={() => updateConfig(configKey, item.id)}
                >
                    <Text style={[styles.styleOptionText, { color: avatarConfig[configKey] === item.id ? '#FFF' : 'rgba(255,255,255,0.6)' }]}>
                        {item.name}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );

    const renderThemedCollection = (title, data) => (
        <View style={styles.collectionSection}>
            <Text style={styles.sectionTitle}>{title}</Text>
            <View style={[styles.gridContainer, { justifyContent: width > 600 ? 'flex-start' : 'space-between' }]}>
                {data.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={[
                            styles.themedCard,
                            {
                                backgroundColor: theme.colors.surface + '80',
                                width: width > 600 ? 120 : (width - 60) / 3
                            },
                            avatarConfig.id === item.id && { borderColor: theme.colors.primary, borderWidth: 2 }
                        ]}
                        onPress={() => selectThemedAvatar(item)}
                    >
                        <Image source={item.source} style={styles.themedThumbnail} />
                        <Text style={[styles.themedName, { color: '#FFF' }]}>{item.name}</Text>
                        {item.type === 'premium' && (
                            <View style={[styles.badge, { backgroundColor: '#FFD700' }]}>
                                <Ionicons name="star" size={10} color="#000" />
                            </View>
                        )}
                        {item.pointsRequired && stats.points < item.pointsRequired && (
                            <View style={[styles.badge, { backgroundColor: '#555' }]}>
                                <Ionicons name="lock-closed" size={10} color="#FFF" />
                            </View>
                        )}
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    return (
        <AuroraBackground style={styles.container} showBackButton={false}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Avatar Studio v2.0</Text>
                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveText}>Complete</Text>
                </TouchableOpacity>
            </View>

            {/* Responsive Preview Section */}
            <View style={[styles.previewSection, { paddingTop: height < 600 ? 10 : 30, paddingBottom: 20 }]}>
                <View style={styles.avatarGlow} />
                <Avatar
                    size={height < 600 ? 160 : 220} // Smaller avatar on small screens
                    skinColor={avatarConfig.skinColor}
                    hairColor={avatarConfig.hairColor}
                    shirtColor={avatarConfig.shirtColor}
                    hairStyle={avatarConfig.hairStyle}
                    eyesStyle={avatarConfig.eyesStyle}
                    mouthStyle={avatarConfig.mouthStyle}
                    source={avatarConfig.source}
                />
                <Text style={styles.previewName}>
                    {avatarConfig.id === 'custom' ? 'Custom Buddy' : THEMED_COLLECTIONS.free.concat(THEMED_COLLECTIONS.premium, THEMED_COLLECTIONS.special).find(a => a.id === avatarConfig.id)?.name}
                </Text>
            </View>

            <View style={styles.tabsContainer}>
                <TouchableOpacity
                    style={[styles.mainTab, avatarType === 'custom' && styles.activeMainTab]}
                    onPress={() => setAvatarType('custom')}
                >
                    <Ionicons name="color-wand-outline" size={20} color={avatarType === 'custom' ? '#FFF' : 'rgba(255,255,255,0.5)'} />
                    <Text style={[styles.mainTabText, avatarType === 'custom' && styles.activeMainTabText]}>Builder</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.mainTab, avatarType === 'themed' && styles.activeMainTab]}
                    onPress={() => setAvatarType('themed')}
                >
                    <Ionicons name="grid-outline" size={20} color={avatarType === 'themed' ? '#FFF' : 'rgba(255,255,255,0.5)'} />
                    <Text style={[styles.mainTabText, avatarType === 'themed' && styles.activeMainTabText]}>Collection</Text>
                </TouchableOpacity>
            </View>

            <BlurView intensity={60} tint="dark" style={styles.controlsContainer}>
                {avatarType === 'custom' ? (
                    <>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryTabs}>
                            {['skin', 'hair', 'hairStyle', 'eyes', 'mouth', 'shirt'].map((cat) => (
                                <TouchableOpacity
                                    key={cat}
                                    style={[styles.tab, activeCategory === cat && styles.activeTab]}
                                    onPress={() => setActiveCategory(cat)}
                                >
                                    <Text style={[styles.tabText, activeCategory === cat && styles.activeTabText]}>
                                        {cat.charAt(0).toUpperCase() + cat.slice(1).replace('Style', ' Type')}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                        <View style={styles.optionsContainer}>
                            {activeCategory === 'hairStyle' && renderStyleOptions('hair', 'hairStyle')}
                            {activeCategory === 'eyes' && renderStyleOptions('eyes', 'eyesStyle')}
                            {activeCategory === 'mouth' && renderStyleOptions('mouth', 'mouthStyle')}
                            {activeCategory === 'skin' && renderColorOptions('skin', 'skinColor')}
                            {activeCategory === 'hair' && renderColorOptions('hair', 'hairColor')}
                            {activeCategory === 'shirt' && renderColorOptions('shirt', 'shirtColor')}
                        </View>
                    </>
                ) : (
                    <ScrollView
                        style={styles.collectionScroll}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 40 }}
                    >
                        {renderThemedCollection('FREE ESSENTIALS', THEMED_COLLECTIONS.free)}
                        {renderThemedCollection('PREMIUM SPIRITS', THEMED_COLLECTIONS.premium)}
                        {renderThemedCollection('SPECIAL MODES', THEMED_COLLECTIONS.special)}
                    </ScrollView>
                )}
            </BlurView>
        </AuroraBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    backButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.15)',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
        letterSpacing: 1,
    },
    saveButton: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 25,
        backgroundColor: '#1DB954',
    },
    saveText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    previewSection: {
        // height: removed fixed height
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarGlow: {
        position: 'absolute',
        width: 250,
        height: 250,
        borderRadius: 125,
        backgroundColor: 'rgba(0,0,0,0.3)',
        zIndex: -1,
    },
    previewName: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
        marginTop: 15,
        opacity: 0.9,
    },
    tabsContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(0,0,0,0.3)',
        marginHorizontal: 30,
        borderRadius: 30,
        padding: 4,
        marginBottom: 15,
        alignSelf: 'stretch',
    },
    mainTab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        gap: 8,
        borderRadius: 25,
    },
    activeMainTab: {
        backgroundColor: 'rgba(255,255,255,0.15)',
    },
    mainTabText: {
        color: 'rgba(255,255,255,0.5)',
        fontWeight: '600',
        fontSize: 14,
    },
    activeMainTabText: {
        color: '#FFF',
    },
    controlsContainer: {
        flex: 1,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        overflow: 'hidden',
        paddingHorizontal: 20,
        paddingTop: 25,
    },
    categoryTabs: {
        flexDirection: 'row',
        marginBottom: 20,
        maxHeight: 40,
    },
    tab: {
        paddingVertical: 6,
        paddingHorizontal: 15,
        marginRight: 8,
    },
    activeTab: {
        borderBottomWidth: 3,
        borderBottomColor: '#1DB954',
    },
    tabText: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: 14,
        fontWeight: '600',
    },
    activeTabText: {
        color: '#FFF',
    },
    styleOption: {
        paddingVertical: 15,
        paddingHorizontal: 25,
        borderRadius: 25,
        marginHorizontal: 10,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    selectedStyleOption: {
        borderColor: '#1DB954',
        backgroundColor: 'rgba(29, 185, 84, 0.2)',
    },
    styleOptionText: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    optionsContainer: {
        alignItems: 'center',
        height: 100,
        justifyContent: 'center',
    },
    optionsScroll: {
        paddingVertical: 10,
    },
    colorOption: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginHorizontal: 8,
        borderWidth: 3,
        borderColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    selectedOption: {
        borderColor: '#FFF',
        transform: [{ scale: 1.1 }],
    },
    collectionScroll: {
        flex: 1,
    },
    collectionSection: {
        marginBottom: 25,
    },
    sectionTitle: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1.2,
        marginBottom: 10,
        marginLeft: 5,
        textTransform: 'uppercase',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    themedCard: {
        padding: 10,
        borderRadius: 15,
        alignItems: 'center',
        position: 'relative',
    },
    themedThumbnail: {
        width: 70,
        height: 70,
        borderRadius: 35,
        marginBottom: 8,
        backgroundColor: '#0F172A',
    },
    themedName: {
        fontSize: 12,
        fontWeight: '600',
    },
    badge: {
        position: 'absolute',
        top: 5,
        right: 5,
        padding: 4,
        borderRadius: 10,
    },
});

export default AvatarEditorScreen;

