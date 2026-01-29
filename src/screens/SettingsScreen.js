import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, TouchableOpacity } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { SIZES, COLORS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../context/AuthContext';

const SettingsScreen = ({ navigation }) => {
    const { theme, toggleTheme, isDark, setTheme, currentThemeName } = useTheme();
    const { isPremium, togglePremium } = useAuth();
    const [notifications, setNotifications] = useState(true);
    const [haptics, setHaptics] = useState(true);
    const [sound, setSound] = useState(true);

    const SettingItem = ({ label, value, onValueChange, icon }) => (
        <View style={[styles.item, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.itemLeft}>
                <Ionicons name={icon} size={24} color={theme.colors.text} style={{ marginRight: SIZES.medium }} />
                <Text style={[styles.label, { color: theme.colors.text }]}>{label}</Text>
            </View>
            <Switch
                value={value}
                onValueChange={onValueChange}
                trackColor={{ false: '#767577', true: theme.colors.primary }}
                thumbColor={value ? '#fff' : '#f4f3f4'}
            />
        </View>
    );

    return (
        <ScreenWrapper style={styles.container} showBackButton={false}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={[styles.title, { color: theme.colors.text }]}>Settings</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={[styles.sectionHeader, { color: theme.colors.primary }]}>Membership</Text>

                <View style={[styles.item, { backgroundColor: theme.colors.surface, borderLeftWidth: 4, borderLeftColor: isPremium ? '#FFD700' : '#888' }]}>
                    <View style={styles.itemLeft}>
                        <Ionicons name={isPremium ? "star" : "star-outline"} size={24} color={isPremium ? "#FFD700" : theme.colors.text} style={{ marginRight: SIZES.medium }} />
                        <View>
                            <Text style={[styles.label, { color: theme.colors.text }]}>{isPremium ? "Aurora Premium" : "Free Member"}</Text>
                            <Text style={{ fontSize: 12, color: theme.colors.gray }}>{isPremium ? "Full access unlocked" : "Basic features only"}</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        style={[styles.upgradeBtn, { backgroundColor: isPremium ? theme.colors.background : theme.colors.primary }]}
                        onPress={() => isPremium ? togglePremium() : navigation.navigate('Payment')}
                    >
                        <Text style={[styles.upgradeText, { color: isPremium ? theme.colors.text : '#FFF' }]}>{isPremium ? "Downgrade" : "Upgrade"}</Text>
                    </TouchableOpacity>
                </View>

                <Text style={[styles.sectionHeader, { color: theme.colors.primary, marginTop: SIZES.large }]}>Preferences</Text>

                <SettingItem
                    label="Dark Mode"
                    value={isDark}
                    onValueChange={toggleTheme}
                    icon="moon-outline"
                />

                <TouchableOpacity
                    style={[styles.linkItem, { backgroundColor: theme.colors.surface, marginTop: SIZES.medium }]}
                    onPress={() => navigation.navigate('ThemeSelection')}
                >
                    <View style={styles.itemLeft}>
                        <Ionicons name="color-palette-outline" size={24} color={theme.colors.text} style={{ marginRight: SIZES.medium }} />
                        <Text style={[styles.label, { color: theme.colors.text }]}>App Theme</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={{ color: theme.colors.primary, marginRight: SIZES.small }}>
                            {currentThemeName.charAt(0).toUpperCase() + currentThemeName.slice(1)}
                        </Text>
                        <Ionicons name="chevron-forward" size={20} color={theme.colors.text} />
                    </View>
                </TouchableOpacity>

                <SettingItem
                    label="Notifications"
                    value={notifications}
                    onValueChange={setNotifications}
                    icon="notifications-outline"
                />
                <SettingItem
                    label="Haptic Feedback"
                    value={haptics}
                    onValueChange={setHaptics}
                    icon="finger-print-outline"
                />
                <SettingItem
                    label="App Sounds"
                    value={sound}
                    onValueChange={setSound}
                    icon="musical-notes-outline"
                />

                <Text style={[styles.sectionHeader, { color: theme.colors.primary, marginTop: SIZES.large }]}>Support</Text>

                <TouchableOpacity
                    style={[styles.linkItem, { backgroundColor: theme.colors.surface }]}
                    onPress={() => navigation.navigate('QRCode')}
                >
                    <View style={styles.itemLeft}>
                        <Ionicons name="qr-code-outline" size={24} color={theme.colors.text} style={{ marginRight: SIZES.medium }} />
                        <Text style={[styles.label, { color: theme.colors.text }]}>QR Codes</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={theme.colors.text} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.linkItem, { backgroundColor: theme.colors.surface }]}>
                    <Text style={[styles.label, { color: theme.colors.text }]}>Privacy Policy</Text>
                    <Ionicons name="chevron-forward" size={20} color={theme.colors.text} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.linkItem, { backgroundColor: theme.colors.surface }]}>
                    <Text style={[styles.label, { color: theme.colors.text }]}>Terms of Service</Text>
                    <Ionicons name="chevron-forward" size={20} color={theme.colors.text} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.linkItem, { backgroundColor: theme.colors.surface }]}>
                    <Text style={[styles.label, { color: theme.colors.text }]}>About Aurora Calm</Text>
                    <Text style={{ color: theme.colors.text, opacity: 0.5 }}>v1.0.0</Text>
                </TouchableOpacity>

            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SIZES.padding,
    },
    title: {
        fontSize: SIZES.extraLarge,
        fontWeight: 'bold',
    },
    content: {
        padding: SIZES.padding,
    },
    sectionHeader: {
        fontSize: SIZES.medium,
        fontWeight: 'bold',
        marginBottom: SIZES.medium,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.medium,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    label: {
        fontSize: SIZES.medium,
        fontWeight: '500',
    },
    linkItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.medium,
    },
    subHeader: {
        fontSize: SIZES.medium,
        fontWeight: '600',
        marginBottom: SIZES.small,
        marginTop: SIZES.small,
    },
    themeSelector: {
        flexDirection: 'row',
        marginBottom: SIZES.medium,
    },
    themeButton: {
        paddingHorizontal: SIZES.medium,
        paddingVertical: SIZES.small,
        borderRadius: SIZES.radius,
        marginRight: SIZES.small,
        minWidth: 80,
        alignItems: 'center',
    },
    themeButtonText: {
        fontWeight: 'bold',
        fontSize: SIZES.font,
    },
    upgradeBtn: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
    },
    upgradeText: {
        fontWeight: 'bold',
        fontSize: 12,
    }
});

export default SettingsScreen;
