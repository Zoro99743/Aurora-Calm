import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert, Dimensions } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { useSession } from '../context/SessionContext';
import { SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const BADGES = [
    { id: '1', name: 'Bronze', points: 100, icon: 'medal-outline', color: '#CD7F32', unlocked: true },
    { id: '2', name: 'Silver', points: 500, icon: 'medal-outline', color: '#C0C0C0', unlocked: false },
    { id: '3', name: 'Gold', points: 1000, icon: 'medal', color: '#FFD700', unlocked: false },
    { id: '4', name: 'Diamond', points: 2500, icon: 'diamond', color: '#B9F2FF', unlocked: false },
    { id: '5', name: 'Platinum', points: 5000, icon: 'trophy', color: '#E5E4E2', unlocked: false },
    { id: '6', name: 'Legend', points: 10000, icon: 'star', color: '#FF4500', unlocked: false },
];

const REDEEM_ITEMS = [
    { id: '1', name: 'Premium Theme', cost: 500, icon: 'color-palette' },
    { id: '2', name: '1 Month Pro', cost: 2000, icon: 'star' },
    { id: '3', name: 'Nature Sounds Pack', cost: 800, icon: 'musical-note' },
];

const RewardsScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { stats, claimDailyReward, awardPoints } = useSession(); // Access global stats
    const dailyClaimed = stats.lastRewardDate === new Date().toDateString();

    const handleClaimDaily = async () => {
        if (dailyClaimed) {
            Alert.alert("Already Claimed", "Come back tomorrow for more rewards!");
            return;
        }
        const pointsEarned = await claimDailyReward();
        if (pointsEarned) {
            Alert.alert("Reward Claimed!", `You earned ${pointsEarned} points.`);
        }
    };

    const handleRedeem = (item) => {
        if (stats.points >= item.cost) {
            Alert.alert(
                "Redeem Reward",
                `Are you sure you want to redeem ${item.name} for ${item.cost} points?`,
                [
                    { text: "Cancel", style: "cancel" },
                    {
                        text: "Redeem",
                        onPress: () => {
                            awardPoints(-item.cost);
                            Alert.alert("Success", `You redeemed ${item.name}!`);
                        }
                    }
                ]
            );
        } else {
            Alert.alert("Insufficient Points", `You need ${item.cost - stats.points} more points.`);
        }
    };

    const WeeklyCalendar = () => {
        const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
        // Visualize streak simplistically: last N days are checked
        const streakCount = stats.streak;
        // This is a rough approximation for visual flair
        return (
            <View style={[styles.calendarContainer, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.cardTitle, { color: theme.colors.text }]}>Current Streak: {streakCount} Days</Text>
                <View style={styles.daysRow}>
                    {days.map((day, index) => {
                        // Mock logic: shift streak end to today (assume today is index 6 for visuals if we don't know day)
                        // Actually, let's just show the first 'streakCount' circles as active, capped at 7.
                        const isActive = index < (streakCount % 8);
                        return (
                            <View key={index} style={styles.dayColumn}>
                                <View style={[
                                    styles.dayCircle,
                                    {
                                        backgroundColor: isActive ? theme.colors.success : theme.colors.background,
                                        borderColor: isActive ? theme.colors.success : theme.colors.gray,
                                        borderWidth: 1
                                    }
                                ]}>
                                    {isActive && <Ionicons name="checkmark" size={12} color="#FFF" />}
                                </View>
                                <Text style={[styles.dayText, { color: theme.colors.gray }]}>{day}</Text>
                            </View>
                        )
                    })}
                </View>
            </View>
        );
    };

    return (
        <ScreenWrapper style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={[styles.title, { color: theme.colors.text }]}>Rewards</Text>
                    <Text style={[styles.subtitle, { color: theme.colors.text }]}>Your journey to mindfulness.</Text>
                </View>

                {/* Points Card */}
                <LinearGradient
                    colors={theme.colors.gradient.primary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.pointsCard}
                >
                    <View>
                        <Text style={styles.pointsLabel}>Total Points</Text>
                        <Text style={styles.pointsValue}>{stats.points}</Text>
                    </View>
                    <View style={styles.pointsIcon}>
                        <Ionicons name="star" size={40} color="#FFF" />
                    </View>
                </LinearGradient>

                {/* Weekly Calendar */}
                <WeeklyCalendar />

                {/* Daily Reward */}
                <TouchableOpacity
                    style={[styles.dailyCard, { backgroundColor: theme.colors.surface }]}
                    onPress={handleClaimDaily}
                    disabled={dailyClaimed}
                >
                    <View style={styles.dailyInfo}>
                        <Text style={[styles.dailyTitle, { color: theme.colors.text }]}>Daily Login Bonus</Text>
                        <Text style={[styles.dailySubtitle, { color: theme.colors.gray }]}>
                            {dailyClaimed ? "Claimed for today" : "Tap to claim +50 points"}
                        </Text>
                    </View>
                    <View style={[styles.claimButton, { backgroundColor: dailyClaimed ? theme.colors.success : theme.colors.primary }]}>
                        <Text style={styles.claimButtonText}>{dailyClaimed ? "Done" : "Claim"}</Text>
                    </View>
                </TouchableOpacity>

                {/* Redeem Section */}
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Redeem Rewards</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.redeemScroll}>
                    {REDEEM_ITEMS.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[styles.redeemCard, { backgroundColor: theme.colors.surface }]}
                            onPress={() => handleRedeem(item)}
                        >
                            <View style={[styles.redeemIcon, { backgroundColor: theme.colors.background }]}>
                                <Ionicons name={item.icon} size={24} color={theme.colors.primary} />
                            </View>
                            <Text style={[styles.redeemName, { color: theme.colors.text }]}>{item.name}</Text>
                            <Text style={[styles.redeemCost, { color: theme.colors.primary }]}>{item.cost} pts</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Badges Grid */}
                <Text style={[styles.sectionTitle, { color: theme.colors.text, marginTop: 20 }]}>Badges</Text>
                <View style={styles.badgesGrid}>
                    {BADGES.map((badge) => (
                        <View
                            key={badge.id}
                            style={[
                                styles.badgeCard,
                                {
                                    backgroundColor: theme.colors.surface,
                                    opacity: badge.unlocked ? 1 : 0.5
                                }
                            ]}
                        >
                            <View style={[styles.badgeIcon, { backgroundColor: badge.unlocked ? badge.color + '20' : theme.colors.background }]}>
                                <Ionicons name={badge.icon} size={32} color={badge.unlocked ? badge.color : theme.colors.gray} />
                            </View>
                            <Text style={[styles.badgeName, { color: theme.colors.text }]}>{badge.name}</Text>
                            <Text style={[styles.badgePoints, { color: theme.colors.gray }]}>{badge.points} pts</Text>
                            {!badge.unlocked && <Ionicons name="lock-closed" size={16} color={theme.colors.gray} style={styles.lockIcon} />}
                        </View>
                    ))}
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: SIZES.padding,
        paddingBottom: 100,
    },
    header: {
        marginBottom: SIZES.large,
    },
    title: {
        fontSize: SIZES.extraLarge,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: SIZES.medium,
        opacity: 0.7,
        marginTop: SIZES.base,
    },
    pointsCard: {
        borderRadius: SIZES.radius,
        padding: SIZES.padding,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SIZES.large,
        elevation: 5,
    },
    pointsLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: SIZES.medium,
        marginBottom: SIZES.base,
    },
    pointsValue: {
        color: '#FFF',
        fontSize: 48,
        fontWeight: 'bold',
    },
    pointsIcon: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 30,
        padding: 10,
    },
    calendarContainer: {
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.large,
    },
    cardTitle: {
        fontSize: SIZES.medium,
        fontWeight: 'bold',
        marginBottom: SIZES.medium,
    },
    daysRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dayColumn: {
        alignItems: 'center',
        gap: 8,
    },
    dayCircle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dayText: {
        fontSize: 12,
    },
    dailyCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.large,
        elevation: 2,
    },
    dailyTitle: {
        fontSize: SIZES.medium,
        fontWeight: 'bold',
    },
    dailySubtitle: {
        fontSize: SIZES.small,
    },
    claimButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    claimButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 12,
    },
    sectionTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        marginBottom: SIZES.medium,
    },
    redeemScroll: {
        marginBottom: SIZES.large,
    },
    redeemCard: {
        width: 140,
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        marginRight: SIZES.medium,
        alignItems: 'center',
    },
    redeemIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SIZES.small,
    },
    redeemName: {
        fontWeight: 'bold',
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 4,
    },
    redeemCost: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    badgesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    badgeCard: {
        width: '48%',
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        alignItems: 'center',
        marginBottom: SIZES.medium,
        elevation: 2,
    },
    badgeIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SIZES.small,
    },
    badgeName: {
        fontWeight: 'bold',
        fontSize: SIZES.medium,
        marginBottom: 4,
    },
    badgePoints: {
        fontSize: SIZES.small,
    },
    lockIcon: {
        position: 'absolute',
        top: 10,
        right: 10,
    }
});

export default RewardsScreen;
