import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';
import { useDownload } from '../context/DownloadContext';
import PremiumBadge from '../components/PremiumBadge';
import UpgradeModal from '../components/UpgradeModal';
import { SIZES } from '../constants/theme';

const PremiumSettingsScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { isPremium, subscriptionType, getDaysRemaining, togglePremium, activatePremium } = useUser();
    const { getQuotaInfo } = useDownload();
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);

    const quotaInfo = getQuotaInfo();
    const daysRemaining = getDaysRemaining();

    const handleUpgrade = (planType) => {
        activatePremium(planType);
        Alert.alert(
            'Premium Activated! 🎉',
            `You now have ${planType === 'lifetime' ? 'lifetime' : planType} access to all premium features!`,
            [{ text: 'Awesome!', style: 'default' }]
        );
    };

    const handleManageSubscription = () => {
        Alert.alert(
            'Manage Subscription',
            isPremium
                ? 'Your premium subscription is active. Would you like to cancel it?'
                : 'You are currently on the free plan.',
            isPremium
                ? [
                    { text: 'Keep Premium', style: 'cancel' },
                    {
                        text: 'Cancel Subscription',
                        style: 'destructive',
                        onPress: () => {
                            togglePremium();
                            Alert.alert('Subscription Cancelled', 'Your premium features will remain active until the end of your billing period.');
                        },
                    },
                ]
                : [{ text: 'OK', style: 'default' }]
        );
    };

    const premiumFeatures = [
        {
            icon: 'cloud-download',
            title: 'Downloads',
            description: isPremium ? 'Unlimited' : `${quotaInfo.remaining} of ${quotaInfo.total} remaining`,
            unlocked: isPremium,
        },
        {
            icon: 'color-palette',
            title: 'Premium Themes',
            description: isPremium ? '5 exclusive themes unlocked' : 'Locked',
            unlocked: isPremium,
        },
        {
            icon: 'musical-notes',
            title: 'Premium Content',
            description: isPremium ? 'All tracks unlocked' : 'Limited access',
            unlocked: isPremium,
        },
        {
            icon: 'remove-circle',
            title: 'Ad-Free',
            description: isPremium ? 'No ads' : 'Ads enabled',
            unlocked: isPremium,
        },
    ];

    return (
        <ScreenWrapper>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
                        Premium
                    </Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Premium Status Card */}
                <View style={[styles.statusCard, { backgroundColor: theme.colors.surface }]}>
                    {isPremium ? (
                        <LinearGradient
                            colors={['#FFD700', '#FFA500', '#FF8C00']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.premiumGradient}
                        >
                            <PremiumBadge size="large" />
                            <Text style={styles.statusTitle}>Premium Active</Text>
                            <Text style={styles.statusSubtitle}>
                                {subscriptionType === 'lifetime'
                                    ? 'Lifetime Access'
                                    : `${daysRemaining} days remaining`}
                            </Text>
                        </LinearGradient>
                    ) : (
                        <View style={styles.freeStatus}>
                            <Ionicons name="gift-outline" size={48} color={theme.colors.primary} />
                            <Text style={[styles.statusTitle, { color: theme.colors.text }]}>
                                Free Plan
                            </Text>
                            <Text style={[styles.statusSubtitle, { color: theme.colors.text + 'CC' }]}>
                                Upgrade to unlock all features
                            </Text>
                            <TouchableOpacity onPress={() => setShowUpgradeModal(true)}>
                                <LinearGradient
                                    colors={['#FFD700', '#FFA500']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.upgradeButton}
                                >
                                    <Text style={styles.upgradeButtonText}>Upgrade Now</Text>
                                    <Ionicons name="arrow-forward" size={20} color="#FFF" />
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                {/* Features List */}
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                    Premium Features
                </Text>
                <View style={styles.featuresContainer}>
                    {premiumFeatures.map((feature, index) => (
                        <View
                            key={index}
                            style={[styles.featureCard, { backgroundColor: theme.colors.surface }]}
                        >
                            <View
                                style={[
                                    styles.featureIcon,
                                    {
                                        backgroundColor: feature.unlocked
                                            ? theme.colors.primary + '20'
                                            : theme.colors.text + '10',
                                    },
                                ]}
                            >
                                <Ionicons
                                    name={feature.icon}
                                    size={24}
                                    color={feature.unlocked ? theme.colors.primary : theme.colors.text + '66'}
                                />
                            </View>
                            <View style={styles.featureInfo}>
                                <Text style={[styles.featureTitle, { color: theme.colors.text }]}>
                                    {feature.title}
                                </Text>
                                <Text
                                    style={[
                                        styles.featureDescription,
                                        {
                                            color: feature.unlocked
                                                ? theme.colors.primary
                                                : theme.colors.text + '99',
                                        },
                                    ]}
                                >
                                    {feature.description}
                                </Text>
                            </View>
                            {feature.unlocked ? (
                                <Ionicons name="checkmark-circle" size={24} color={theme.colors.primary} />
                            ) : (
                                <Ionicons name="lock-closed" size={24} color={theme.colors.text + '66'} />
                            )}
                        </View>
                    ))}
                </View>

                {/* Manage Subscription */}
                <TouchableOpacity
                    style={[styles.manageButton, { backgroundColor: theme.colors.surface }]}
                    onPress={handleManageSubscription}
                >
                    <Ionicons name="settings-outline" size={24} color={theme.colors.text} />
                    <Text style={[styles.manageButtonText, { color: theme.colors.text }]}>
                        Manage Subscription
                    </Text>
                    <Ionicons name="chevron-forward" size={24} color={theme.colors.text + '66'} />
                </TouchableOpacity>

                {/* Test Toggle (for development) */}
                <TouchableOpacity
                    style={[styles.testButton, { backgroundColor: theme.colors.primary + '20' }]}
                    onPress={togglePremium}
                >
                    <Text style={[styles.testButtonText, { color: theme.colors.primary }]}>
                        🧪 Toggle Premium (Test Mode)
                    </Text>
                </TouchableOpacity>
            </ScrollView>

            {/* Upgrade Modal */}
            <UpgradeModal
                visible={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                onUpgrade={handleUpgrade}
            />
        </ScreenWrapper>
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
        paddingHorizontal: SIZES.padding,
        paddingTop: 60,
        paddingBottom: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    statusCard: {
        marginHorizontal: SIZES.padding,
        borderRadius: 24,
        overflow: 'hidden',
        marginBottom: 30,
    },
    premiumGradient: {
        padding: 30,
        alignItems: 'center',
    },
    freeStatus: {
        padding: 30,
        alignItems: 'center',
    },
    statusTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 16,
        color: '#FFF',
    },
    statusSubtitle: {
        fontSize: 16,
        marginTop: 8,
        color: '#FFF',
        opacity: 0.9,
    },
    upgradeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 24,
        marginTop: 20,
        gap: 8,
    },
    upgradeButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        paddingHorizontal: SIZES.padding,
        marginBottom: 16,
    },
    featuresContainer: {
        paddingHorizontal: SIZES.padding,
        marginBottom: 20,
    },
    featureCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
    },
    featureIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    featureInfo: {
        flex: 1,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    featureDescription: {
        fontSize: 14,
    },
    manageButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: SIZES.padding,
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
    },
    manageButtonText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 12,
    },
    testButton: {
        marginHorizontal: SIZES.padding,
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 40,
    },
    testButtonText: {
        fontSize: 14,
        fontWeight: '600',
    },
});

export default PremiumSettingsScreen;
