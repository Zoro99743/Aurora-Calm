import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
    ImageBackground,
    Animated,
    Dimensions,
    Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import RazorpayMockModal from '../components/RazorpayMockModal';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';
import { useSession } from '../context/SessionContext';
import { SIZES } from '../constants/theme';

const { width } = Dimensions.get('window');

const PAYMENT_OPTIONS = [
    {
        id: 'premium_monthly',
        title: 'Aurora Premium',
        price: '₹199',
        duration: '/month',
        description: 'Unlock all avatars, sounds, and customized sessions.',
        color: ['#FFD700', '#FFA500'],
        icon: 'star',
        type: 'subscription',
        popular: true
    },
    {
        id: 'credits_500',
        title: '500 Credits',
        price: '₹99',
        description: 'Boost your balance to unlock specific items.',
        color: ['#1DB954', '#191414'],
        icon: 'wallet',
        type: 'credits',
        amount: 500
    }
];

const PaymentScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { isPremium, togglePremium } = useUser();
    const { stats, awardPoints } = useSession();
    const [loading, setLoading] = useState(false);
    const [showRazorpay, setShowRazorpay] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 800,
                useNativeDriver: true,
            })
        ]).start();
    }, []);

    const handlePayment = async (item) => {
        if (item.type === 'subscription' && isPremium) {
            Alert.alert("Already Premium", "You are already an Aurora Premium member.");
            return;
        }
        setSelectedItem(item);
        setShowRazorpay(true);
    };

    const onPaymentSuccess = () => {
        setShowRazorpay(false);
        if (selectedItem.type === 'subscription') {
            if (!isPremium) togglePremium();
        } else if (selectedItem.type === 'credits') {
            awardPoints(selectedItem.amount);
        }

        Alert.alert(
            "Payment Successful",
            `You successfully purchased ${selectedItem.title}!`,
            [{ text: "OK", onPress: () => navigation.goBack() }]
        );
    };

    const handleRedeemPremium = () => {
        const COST = 2000;
        if (isPremium) {
            Alert.alert("Already Premium", "You don't need to redeem this.");
            return;
        }
        if (stats.points >= COST) {
            Alert.alert(
                "Redeem Premium",
                `Spend ${COST} points for 1 Month of Premium?`,
                [
                    { text: "Cancel", style: "cancel" },
                    {
                        text: "Redeem",
                        onPress: () => {
                            awardPoints(-COST);
                            togglePremium();
                            Alert.alert("Success", "Welcome to Aurora Premium! 🌟");
                        }
                    }
                ]
            );
        } else {
            Alert.alert("Insufficient Points", `You need ${COST - stats.points} more points.`);
        }
    };

    const renderHeader = () => (
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Ionicons name="chevron-back" size={28} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Premium Store</Text>
            <View style={styles.pointsBadge}>
                <LinearGradient
                    colors={['#FFD700', '#FFA500']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.pointsGradient}
                >
                    <Ionicons name="diamond" size={14} color="#FFF" />
                    <Text style={styles.pointsText}>{stats.points}</Text>
                </LinearGradient>
            </View>
        </View>
    );

    return (
        <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&q=80' }} // Abstract Dark/Purple
            style={styles.container}
        >
            <LinearGradient
                colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.9)']}
                style={styles.gradientOverlay}
            >
                {renderHeader()}

                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

                        {/* Hero Section */}
                        <View style={styles.heroSection}>
                            <Text style={styles.heroTitle}>Unlock Your Full Potential</Text>
                            <Text style={styles.heroSubtitle}>
                                Get access to exclusive meditation tracks, advanced analytics, and premium avatars.
                            </Text>
                        </View>

                        {/* Redeem Card */}
                        <View style={styles.glassCardWrapper}>
                            <BlurView intensity={30} tint="dark" style={styles.glassCard}>
                                <View style={styles.redeemHeader}>
                                    <View style={styles.iconCircle}>
                                        <Ionicons name="gift" size={24} color="#FFF" />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.cardTitle}>Redeem with Points</Text>
                                        <Text style={styles.cardDesc}>Use your hard-earned points.</Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    style={styles.redeemButton}
                                    onPress={handleRedeemPremium}
                                >
                                    <LinearGradient
                                        colors={['#E53170', '#FF5C8D']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.redeemGradient}
                                    >
                                        <Text style={styles.redeemButtonText}>Get Premium (2000 pts)</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </BlurView>
                        </View>

                        <Text style={styles.sectionTitle}>Available Plans</Text>

                        {/* Payment Options */}
                        {PAYMENT_OPTIONS.map((item, index) => (
                            <TouchableOpacity
                                key={item.id}
                                activeOpacity={0.9}
                                onPress={() => handlePayment(item)}
                                style={styles.planCardContainer}
                            >
                                <LinearGradient
                                    colors={
                                        item.type === 'subscription'
                                            ? ['rgba(29, 185, 84, 0.2)', 'rgba(29, 185, 84, 0.05)'] // Subtle green for premium
                                            : ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']
                                    }
                                    style={[
                                        styles.planCard,
                                        item.type === 'subscription' && styles.popularBorder
                                    ]}
                                >
                                    {item.popular && (
                                        <View style={styles.popularBadge}>
                                            <Text style={styles.popularText}>MOST POPULAR</Text>
                                        </View>
                                    )}

                                    <View style={styles.planContent}>
                                        <View style={[
                                            styles.planIcon,
                                            { backgroundColor: item.type === 'subscription' ? '#1DB954' : '#333' }
                                        ]}>
                                            <Ionicons
                                                name={item.icon}
                                                size={24}
                                                color="#FFF"
                                            />
                                        </View>

                                        <View style={styles.planDetails}>
                                            <Text style={styles.planTitle}>{item.title}</Text>
                                            <Text style={styles.planDesc}>{item.description}</Text>
                                        </View>

                                        <View style={styles.planPrice}>
                                            <Text style={styles.priceAmount}>{item.price}</Text>
                                            {item.duration && <Text style={styles.pricePeriod}>{item.duration}</Text>}
                                        </View>
                                    </View>
                                </LinearGradient>
                            </TouchableOpacity>
                        ))}

                        <View style={styles.footer}>
                            <Ionicons name="lock-closed" size={14} color="rgba(255,255,255,0.5)" />
                            <Text style={styles.footerText}>Secured by Razorpay. Cancel anytime.</Text>
                        </View>

                    </Animated.View>
                </ScrollView>
            </LinearGradient>

            <RazorpayMockModal
                visible={showRazorpay}
                amount={selectedItem?.price.replace('₹', '') || '0'}
                onClose={() => setShowRazorpay(false)}
                onSuccess={onPaymentSuccess}
            />
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    gradientOverlay: {
        flex: 1,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SIZES.padding,
        marginBottom: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 20,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFF',
    },
    pointsBadge: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    pointsGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    pointsText: {
        fontWeight: 'bold',
        color: '#FFF',
        fontSize: 12,
    },
    content: {
        paddingHorizontal: SIZES.padding,
        paddingBottom: 40,
    },
    heroSection: {
        marginBottom: 30,
        alignItems: 'center',
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 8,
    },
    heroSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'center',
        lineHeight: 20,
        paddingHorizontal: 20,
    },
    glassCardWrapper: {
        borderRadius: 24,
        overflow: 'hidden',
        marginBottom: 30,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    glassCard: {
        padding: 20,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    redeemHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        gap: 15,
    },
    iconCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(229, 49, 112, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 4,
    },
    cardDesc: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.7)',
    },
    redeemButton: {
        borderRadius: 16,
        overflow: 'hidden',
        marginTop: 10,
    },
    redeemGradient: {
        paddingVertical: 14,
        alignItems: 'center',
    },
    redeemButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 20,
        marginLeft: 4,
    },
    planCardContainer: {
        marginBottom: 20,
        borderRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    planCard: {
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        position: 'relative',
    },
    popularBorder: {
        borderColor: '#1DB954',
        borderWidth: 1.5,
    },
    popularBadge: {
        position: 'absolute',
        top: -12,
        right: 20,
        backgroundColor: '#1DB954',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    popularText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    planContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    planIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    planDetails: {
        flex: 1,
    },
    planTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 4,
    },
    planDesc: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.6)',
        lineHeight: 16,
    },
    planPrice: {
        alignItems: 'flex-end',
    },
    priceAmount: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
    },
    pricePeriod: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.5)',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        gap: 6,
    },
    footerText: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: 12,
    },
});

export default PaymentScreen;
