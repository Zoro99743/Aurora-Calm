import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { SIZES } from '../constants/theme';

const { width } = Dimensions.get('window');

const DailyRewardsModal = ({ visible, onClose, dayCount = 1, onClaim, isClaimed = false }) => {
    // Generate rewards dynamically based on streak
    // We show a 7-day window. If streak is 8, we show days 8-14, or loop it.
    // simpler: Show days 1-7, but highlight the current one in the cycle.

    const cycleDay = ((dayCount - 1) % 7) + 1; // 1 to 7

    const rewards = Array.from({ length: 7 }, (_, i) => {
        const day = i + 1;
        const isCurrent = day === cycleDay;
        const isPast = day < cycleDay;

        let reward = '50 Credits';
        let icon = 'wallet-outline';

        if (day === 3) { reward = 'New Avatar'; icon = 'person-outline'; }
        if (day === 5) { reward = 'Pro Theme'; icon = 'color-palette-outline'; }
        if (day === 7) { reward = 'Moksha Icon'; icon = 'star-outline'; }

        // Bonus for higher streaks
        if (dayCount > 7 && (day === 1 || day === 4)) {
            reward = '100 Credits';
        }

        return {
            day: day, // This is just relative day in cycle
            displayDay: dayCount - cycleDay + day, // Actual day number
            reward,
            icon,
            claimed: isPast || (isCurrent && isClaimed),
            current: isCurrent,
            special: day === 7
        };
    });

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <BlurView intensity={80} tint="dark" style={styles.blurContainer}>
                    <View style={styles.modalContent}>
                        <LinearGradient
                            colors={['#1DB954', '#191414']}
                            style={styles.header}
                        >
                            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                                <Ionicons name="close" size={24} color="#FFF" />
                            </TouchableOpacity>
                            <Ionicons name="gift-outline" size={50} color="#FFF" />
                            <Text style={styles.title}>Daily Zen Rewards</Text>
                            <Text style={styles.subtitle}>Day {dayCount} Streak! 🧘‍♂️</Text>
                        </LinearGradient>

                        <View style={styles.rewardsGrid}>
                            {rewards.map((item, index) => (
                                <View
                                    key={index}
                                    style={[
                                        styles.rewardCard,
                                        item.claimed && styles.claimedCard,
                                        item.current && styles.currentCard
                                    ]}
                                >
                                    <Text style={[styles.dayText, item.claimed && styles.claimedText]}>Day {item.displayDay}</Text>
                                    <Ionicons
                                        name={item.claimed ? "checkmark-circle" : item.icon}
                                        size={24}
                                        color={item.current ? "#1DB954" : item.claimed ? "#555" : "#FFF"}
                                    />
                                    <Text style={[styles.rewardText, item.claimed && styles.claimedText]}>{item.reward}</Text>
                                </View>
                            ))}
                        </View>

                        <TouchableOpacity
                            style={[
                                styles.claimButton,
                                isClaimed && { backgroundColor: '#333' }
                            ]}
                            onPress={onClaim}
                            disabled={isClaimed}
                        >
                            <Text style={[styles.claimButtonText, isClaimed && { color: '#888' }]}>
                                {isClaimed ? "Come back tomorrow" : "Claim Today's Reward"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </BlurView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    blurContainer: {
        width: '90%',
        borderRadius: 30,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    modalContent: {
        backgroundColor: 'rgba(0,0,0,0.8)',
    },
    header: {
        padding: 30,
        alignItems: 'center',
    },
    title: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 10,
    },
    subtitle: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 16,
        marginTop: 5,
    },
    rewardsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 20,
        justifyContent: 'space-between',
        gap: 10,
    },
    rewardCard: {
        width: (width * 0.9 - 60) / 3.2,
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 12,
        borderRadius: 15,
        alignItems: 'center',
        marginBottom: 5,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    currentCard: {
        borderColor: '#1DB954',
        backgroundColor: 'rgba(29, 185, 84, 0.1)',
        transform: [{ scale: 1.05 }],
    },
    claimedCard: {
        opacity: 0.5,
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    dayText: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 10,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    rewardText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
        marginTop: 5,
        textAlign: 'center',
    },
    claimedText: {
        textDecorationLine: 'line-through',
    },
    claimButton: {
        backgroundColor: '#1DB954',
        marginHorizontal: 30,
        marginVertical: 20,
        paddingVertical: 15,
        borderRadius: 25,
        alignItems: 'center',
    },
    claimButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    closeButton: {
        position: 'absolute',
        top: 15,
        right: 15,
        padding: 5,
        zIndex: 10,
    }
});

export default DailyRewardsModal;
