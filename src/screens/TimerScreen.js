import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Vibration } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { useSession } from '../context/SessionContext';
import { SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer } from 'expo-audio';


const TimerScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { addSession } = useSession();
    const [secondsLeft, setSecondsLeft] = useState(300); // Default 5 mins
    const [isActive, setIsActive] = useState(false);
    const [initialTime, setInitialTime] = useState(300);
    const [customTime, setCustomTime] = useState('');
    const intervalRef = useRef(null);

    // Background Audio for Timer
    // Using a simple ambient sound (Rainfall) for the timer background
    const AMBIENT_SOUND_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
    const player = useAudioPlayer(AMBIENT_SOUND_URL, { loop: true });

    useEffect(() => {
        if (isActive) {
            if (player) player.play(); // Start audio
            intervalRef.current = setInterval(() => {
                setSecondsLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(intervalRef.current);
                        setIsActive(false);
                        handleComplete();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            clearInterval(intervalRef.current);
            if (player) player.pause(); // Pause audio
        }
        return () => {
            clearInterval(intervalRef.current);
            if (player) player.pause();
        };
    }, [isActive, player]);

    const handleComplete = async () => {
        Vibration.vibrate([500, 500, 500]);

        // Log the session (convert initialTime seconds to minutes)
        const minutes = Math.floor(initialTime / 60);
        await addSession(minutes, 'Timer');

        Alert.alert("Namaste", "Meditation session completed.", [
            { text: "OK", onPress: () => navigation.goBack() }
        ]);
    };

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        setSecondsLeft(initialTime);
    };

    const setDuration = (minutes) => {
        const sec = minutes * 60;
        setInitialTime(sec);
        setSecondsLeft(sec);
        setIsActive(false);
        setCustomTime('');
    };

    const handleCustomDuration = () => {
        const mins = parseInt(customTime);
        if (!isNaN(mins) && mins > 0) {
            setDuration(mins);
        } else {
            Alert.alert("Invalid Input", "Please enter a valid number of minutes.");
        }
    };

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <ScreenWrapper style={styles.container}>
            {/* Header with Close button removed, using Global Back Button from ScreenWrapper */}
            <View style={{ height: 20 }} />

            <View style={styles.timerContainer}>
                <Text style={[styles.timerText, { color: theme.colors.primary }]}>
                    {formatTime(secondsLeft)}
                </Text>
                <Text style={[styles.statusText, { color: theme.colors.text }]}>
                    {isActive ? 'Meditating...' : 'Ready to Start'}
                </Text>
            </View>

            <View style={styles.controls}>
                <View style={styles.presets}>
                    {[5, 10, 15].map((min) => (
                        <TouchableOpacity
                            key={min}
                            style={[
                                styles.presetButton,
                                {
                                    backgroundColor: initialTime === min * 60 ? theme.colors.primary : theme.colors.surface,
                                    borderColor: theme.colors.primary,
                                    borderWidth: 1
                                }
                            ]}
                            onPress={() => setDuration(min)}
                        >
                            <Text style={[
                                styles.presetText,
                                { color: initialTime === min * 60 ? '#FFF' : theme.colors.text }
                            ]}>{min} min</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.customInputContainer}>
                    <TextInput
                        style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.text, backgroundColor: theme.colors.surface }]}
                        placeholder="Custom (min)"
                        placeholderTextColor={theme.colors.gray}
                        keyboardType="numeric"
                        value={customTime}
                        onChangeText={setCustomTime}
                    />
                    <TouchableOpacity
                        style={[styles.setButton, { backgroundColor: theme.colors.secondary }]}
                        onPress={handleCustomDuration}
                    >
                        <Text style={styles.setButtonText}>Set</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.mainActions}>
                    <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: isActive ? theme.colors.error : theme.colors.primary }]}
                        onPress={toggleTimer}
                    >
                        <Ionicons name={isActive ? "pause" : "play"} size={32} color="#FFF" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.text }]}
                        onPress={resetTimer}
                    >
                        <Ionicons name="refresh" size={32} color={theme.colors.text} />
                    </TouchableOpacity>
                </View>
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SIZES.padding,
    },
    // header style removed
    timerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    timerText: {
        fontSize: 80,
        fontWeight: 'bold',
        fontVariant: ['tabular-nums'],
    },
    statusText: {
        fontSize: SIZES.large,
        opacity: 0.7,
        marginTop: SIZES.base,
    },
    controls: {
        paddingBottom: SIZES.padding * 2,
    },
    presets: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: SIZES.large,
    },
    presetButton: {
        paddingVertical: SIZES.small,
        paddingHorizontal: SIZES.large,
        borderRadius: SIZES.radius,
        minWidth: 80,
        alignItems: 'center',
    },
    presetText: {
        fontWeight: 'bold',
        fontSize: SIZES.medium,
    },
    customInputContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: SIZES.large * 2,
        gap: SIZES.small,
    },
    input: {
        borderWidth: 1,
        borderRadius: SIZES.radius,
        paddingHorizontal: SIZES.medium,
        paddingVertical: SIZES.small,
        width: 120,
        textAlign: 'center',
        fontSize: SIZES.medium,
    },
    setButton: {
        justifyContent: 'center',
        paddingHorizontal: SIZES.medium,
        borderRadius: SIZES.radius,
    },
    setButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
    mainActions: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: SIZES.large,
    },
    actionButton: {
        width: 70,
        height: 70,
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    }
});

export default TimerScreen;
