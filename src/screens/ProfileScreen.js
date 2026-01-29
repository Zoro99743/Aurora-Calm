import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, useWindowDimensions } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useSession } from '../context/SessionContext';
import { SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import Avatar from '../components/avatar/Avatar';

const { width } = Dimensions.get('window');

const ProfileScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { user, logout, currentAvatar } = useAuth();


    const { stats: sessionStats } = useSession(); // Access real stats

    const stats = [
        { label: 'Minutes', value: sessionStats.minutes.toString(), icon: 'time-outline' },
        { label: 'Sessions', value: sessionStats.sessions.toString(), icon: 'leaf-outline' },
        { label: 'Streak', value: `${sessionStats.streak}d`, icon: 'flame-outline' },
    ];

    const menuItems = [
        { title: 'Appearance', icon: 'color-palette-outline', route: 'ThemeSelection', subtitle: theme.name },
        { title: 'Avatar Editor', icon: 'person-outline', route: 'AvatarEditor' },
        { title: 'QR Codes', icon: 'qr-code-outline', route: 'QRCode' },
        { title: 'Settings', icon: 'settings-outline', route: 'Settings' },
        { title: 'Help & Support', icon: 'help-circle-outline', route: 'Settings' },
    ];

    return (
        <ScreenWrapper style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: theme.colors.text }]}>Profile</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
                        <Ionicons name="settings-outline" size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                </View>

                <View style={styles.profileHeader}>
                    <TouchableOpacity
                        style={styles.avatarWrapper}
                        onPress={() => navigation.navigate('AvatarEditor')}
                    >
                        <View style={[styles.avatarGlow, { backgroundColor: theme.colors.primary + '30' }]} />
                        <Avatar
                            size={110}
                            source={currentAvatar?.source}
                            skinColor={currentAvatar?.skinColor}
                            hairColor={currentAvatar?.hairColor}
                            shirtColor={currentAvatar?.shirtColor}
                        />

                        <View style={[styles.editIcon, { backgroundColor: theme.colors.primary }]}>
                            <Ionicons name="pencil" size={14} color="#FFF" />
                        </View>
                    </TouchableOpacity>

                    <Text style={[styles.name, { color: theme.colors.text }]}>{user?.displayName || 'Aurora User'}</Text>
                    <Text style={[styles.email, { color: theme.colors.text + '80' }]}>
                        {user?.email || (user?.phoneNumber ? user.phoneNumber : 'Premium Member')}
                    </Text>
                </View>

                {/* Stats Section */}
                <View style={styles.statsContainer}>
                    {stats.map((stat, index) => (
                        <View key={index} style={[styles.statCard, { backgroundColor: theme.colors.surface + '80' }]}>
                            <Ionicons name={stat.icon} size={20} color={theme.colors.primary} />
                            <Text style={[styles.statValue, { color: theme.colors.text }]}>{stat.value}</Text>
                            <Text style={[styles.statLabel, { color: theme.colors.text + '60' }]}>{stat.label}</Text>
                        </View>
                    ))}
                </View>

                {/* Menu Section */}
                <View style={styles.menuContainer}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text + '80' }]}>ACCOUNT & PREFERENCES</Text>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[styles.menuItem, { backgroundColor: theme.colors.surface + '50' }]}
                            onPress={() => navigation.navigate(item.route)}
                        >
                            <View style={styles.menuItemLeft}>
                                <View style={[styles.menuIcon, { backgroundColor: theme.colors.primary + '15' }]}>
                                    <Ionicons name={item.icon} size={22} color={theme.colors.primary} />
                                </View>
                                <View>
                                    <Text style={[styles.menuItemTitle, { color: theme.colors.text }]}>{item.title}</Text>
                                    {item.subtitle && (
                                        <Text style={[styles.menuItemSubtitle, { color: theme.colors.text + '50' }]}>{item.subtitle} Mode</Text>
                                    )}
                                </View>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={theme.colors.text + '30'} />
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity
                    style={[styles.logoutButton, { backgroundColor: theme.colors.error + '15' }]}
                    onPress={logout}
                >
                    <Ionicons name="log-out-outline" size={20} color={theme.colors.error} />
                    <Text style={[styles.logoutText, { color: theme.colors.error }]}>Sign Out</Text>
                </TouchableOpacity>
                <Text style={[styles.versionText, { color: theme.colors.text + '30' }]}>Version 1.0.4 • Aurora Calm</Text>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: SIZES.padding,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SIZES.large,
        marginTop: 10,
    },
    backButton: {
        padding: 4,
    },
    title: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    profileHeader: {
        alignItems: 'center',
        marginVertical: SIZES.extraLarge,
    },
    avatarWrapper: {
        position: 'relative',
        marginBottom: SIZES.medium,
        zIndex: 1,
    },
    avatarGlow: {
        position: 'absolute',
        width: 130,
        height: 130,
        borderRadius: 65,
        top: -10,
        left: -10,
        zIndex: -1,
    },
    editIcon: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#000',
    },
    name: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 4,
    },
    email: {
        fontSize: 14,
        letterSpacing: 0.3,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SIZES.extraLarge,
        gap: 12,
    },
    statCard: {
        flex: 1,
        padding: 16,
        borderRadius: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    statValue: {
        fontSize: 18,
        fontWeight: '700',
        marginTop: 8,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    menuContainer: {
        marginBottom: SIZES.extraLarge,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1,
        marginBottom: 16,
        marginLeft: 4,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 14,
        borderRadius: 18,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.03)',
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    menuIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuItemTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    menuItemSubtitle: {
        fontSize: 12,
        marginTop: 2,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        paddingVertical: 16,
        borderRadius: 20,
        marginTop: SIZES.medium,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '700',
    },
    versionText: {
        textAlign: 'center',
        marginTop: 24,
        fontSize: 12,
        fontWeight: '500',
    },
});

export default ProfileScreen;

