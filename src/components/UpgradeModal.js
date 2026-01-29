import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal,
    TouchableOpacity,
    ScrollView,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const { width, height } = Dimensions.get('window');

const PREMIUM_FEATURES = [
    {
        icon: 'cloud-download',
        title: 'Unlimited Downloads',
        description: 'Download as many meditations and sleep stories as you want',
    },
    {
        icon: 'color-palette',
        title: 'Exclusive Themes',
        description: 'Access to premium themes like Cosmic Silence, Zen Nature & more',
    },
    {
        icon: 'remove-circle',
        title: 'Ad-Free Experience',
        description: 'Enjoy your meditation without any interruptions',
    },
    {
        icon: 'musical-notes',
        title: 'Premium Content',
        description: 'Unlock exclusive meditation tracks and sleep stories',
    },
    {
        icon: 'stats-chart',
        title: 'Advanced Analytics',
        description: 'Detailed insights into your meditation journey',
    },
    {
        icon: 'headset',
        title: 'Priority Support',
        description: 'Get help faster with premium support',
    },
];

const SUBSCRIPTION_PLANS = [
    {
        id: 'monthly',
        name: 'Monthly',
        price: '$9.99',
        period: '/month',
        savings: null,
        popular: false,
    },
    {
        id: 'yearly',
        name: 'Yearly',
        price: '$79.99',
        period: '/year',
        savings: 'Save 33%',
        popular: true,
    },
    {
        id: 'lifetime',
        name: 'Lifetime',
        price: '$149.99',
        period: 'one-time',
        savings: 'Best Value',
        popular: false,
    },
];

const UpgradeModal = ({ visible, onClose, onUpgrade }) => {
    const { theme } = useTheme();
    const [selectedPlan, setSelectedPlan] = React.useState('yearly');

    const handleUpgrade = () => {
        if (onUpgrade) {
            onUpgrade(selectedPlan);
        }
        onClose();
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
            onRequestClose={onClose}
        >
            <BlurView intensity={80} style={styles.modalContainer}>
                <View style={[styles.modalContent, { backgroundColor: theme.colors.background }]}>
                    {/* Close Button */}
                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <Ionicons name="close" size={28} color={theme.colors.text} />
                    </TouchableOpacity>

                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                    >
                        {/* Header */}
                        <LinearGradient
                            colors={['#FFD700', '#FFA500', '#FF8C00']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.headerGradient}
                        >
                            <Ionicons name="diamond" size={48} color="#FFF" />
                            <Text style={styles.headerTitle}>Upgrade to Premium</Text>
                            <Text style={styles.headerSubtitle}>
                                Unlock the full Aurora Calm experience
                            </Text>
                        </LinearGradient>

                        {/* Features */}
                        <View style={styles.featuresContainer}>
                            {PREMIUM_FEATURES.map((feature, index) => (
                                <View
                                    key={index}
                                    style={[
                                        styles.featureItem,
                                        { backgroundColor: theme.colors.surface },
                                    ]}
                                >
                                    <View
                                        style={[
                                            styles.featureIcon,
                                            { backgroundColor: theme.colors.primary + '20' },
                                        ]}
                                    >
                                        <Ionicons
                                            name={feature.icon}
                                            size={24}
                                            color={theme.colors.primary}
                                        />
                                    </View>
                                    <View style={styles.featureText}>
                                        <Text
                                            style={[
                                                styles.featureTitle,
                                                { color: theme.colors.text },
                                            ]}
                                        >
                                            {feature.title}
                                        </Text>
                                        <Text
                                            style={[
                                                styles.featureDescription,
                                                { color: theme.colors.text + 'CC' },
                                            ]}
                                        >
                                            {feature.description}
                                        </Text>
                                    </View>
                                </View>
                            ))}
                        </View>

                        {/* Subscription Plans */}
                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                            Choose Your Plan
                        </Text>
                        <View style={styles.plansContainer}>
                            {SUBSCRIPTION_PLANS.map((plan) => (
                                <TouchableOpacity
                                    key={plan.id}
                                    style={[
                                        styles.planCard,
                                        {
                                            backgroundColor:
                                                selectedPlan === plan.id
                                                    ? theme.colors.primary + '20'
                                                    : theme.colors.surface,
                                            borderColor:
                                                selectedPlan === plan.id
                                                    ? theme.colors.primary
                                                    : 'transparent',
                                        },
                                    ]}
                                    onPress={() => setSelectedPlan(plan.id)}
                                >
                                    {plan.popular && (
                                        <View style={styles.popularBadge}>
                                            <Text style={styles.popularText}>MOST POPULAR</Text>
                                        </View>
                                    )}
                                    <Text style={[styles.planName, { color: theme.colors.text }]}>
                                        {plan.name}
                                    </Text>
                                    <View style={styles.priceRow}>
                                        <Text
                                            style={[styles.planPrice, { color: theme.colors.primary }]}
                                        >
                                            {plan.price}
                                        </Text>
                                        <Text
                                            style={[
                                                styles.planPeriod,
                                                { color: theme.colors.text + '99' },
                                            ]}
                                        >
                                            {plan.period}
                                        </Text>
                                    </View>
                                    {plan.savings && (
                                        <Text
                                            style={[
                                                styles.planSavings,
                                                { color: theme.colors.success },
                                            ]}
                                        >
                                            {plan.savings}
                                        </Text>
                                    )}
                                    {selectedPlan === plan.id && (
                                        <View style={styles.checkmark}>
                                            <Ionicons
                                                name="checkmark-circle"
                                                size={24}
                                                color={theme.colors.primary}
                                            />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Upgrade Button */}
                        <TouchableOpacity onPress={handleUpgrade}>
                            <LinearGradient
                                colors={['#FFD700', '#FFA500']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.upgradeButton}
                            >
                                <Text style={styles.upgradeButtonText}>
                                    Start Premium Now
                                </Text>
                                <Ionicons name="arrow-forward" size={20} color="#FFF" />
                            </LinearGradient>
                        </TouchableOpacity>

                        {/* Footer */}
                        <Text style={[styles.footer, { color: theme.colors.text + '99' }]}>
                            Cancel anytime. No questions asked.
                        </Text>
                    </ScrollView>
                </View>
            </BlurView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modalContent: {
        height: height * 0.95,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        overflow: 'hidden',
    },
    closeButton: {
        position: 'absolute',
        top: 16,
        right: 16,
        zIndex: 10,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    headerGradient: {
        padding: 40,
        alignItems: 'center',
        paddingTop: 60,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
        marginTop: 16,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#FFF',
        marginTop: 8,
        opacity: 0.9,
    },
    featuresContainer: {
        padding: 20,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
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
    featureText: {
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
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    plansContainer: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    planCard: {
        padding: 20,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 2,
        position: 'relative',
    },
    popularBadge: {
        position: 'absolute',
        top: -8,
        right: 20,
        backgroundColor: '#FF6B6B',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    popularText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    planName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 4,
    },
    planPrice: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    planPeriod: {
        fontSize: 16,
        marginLeft: 4,
    },
    planSavings: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: 4,
    },
    checkmark: {
        position: 'absolute',
        top: 20,
        right: 20,
    },
    upgradeButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 20,
        padding: 18,
        borderRadius: 16,
        gap: 8,
    },
    upgradeButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    footer: {
        textAlign: 'center',
        fontSize: 12,
        marginTop: 20,
        paddingHorizontal: 40,
    },
});

export default UpgradeModal;
