import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Audio } from 'expo-av';

/**
 * Audio Test Screen
 * Use this to test if audio playback works in your app
 * Navigate to this screen to test different audio URLs
 */
const AudioTestScreen = ({ navigation }) => {
    const [testResults, setTestResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    // Test URLs
    const testUrls = [
        {
            name: 'Pixabay Audio 1',
            url: 'https://cdn.pixabay.com/audio/2022/03/15/audio_8172b9b31f.mp3',
        },
        {
            name: 'Pixabay Audio 2',
            url: 'https://cdn.pixabay.com/audio/2021/08/04/audio_7f5137c4a9.mp3',
        },
        {
            name: 'SoundHelix',
            url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        },
    ];

    const addResult = (message, isError = false) => {
        const timestamp = new Date().toLocaleTimeString();
        setTestResults(prev => [...prev, { message, isError, timestamp }]);
        console.log(`[${timestamp}] ${message}`);
    };

    const testAudioUrl = async (url, name) => {
        setIsLoading(true);
        addResult(`Testing: ${name}`);
        addResult(`URL: ${url}`);

        try {
            // Step 1: Set audio mode
            addResult('Setting audio mode...');
            await Audio.setAudioModeAsync({
                playsInSilentModeIOS: true,
                staysActiveInBackground: false,
                shouldDuckAndroid: true,
                playThroughEarpieceAndroid: false,
            });
            addResult('✓ Audio mode set');

            // Step 2: Create sound
            addResult('Creating sound object...');
            const { sound } = await Audio.Sound.createAsync(
                { uri: url },
                { shouldPlay: false, volume: 1.0 }
            );
            addResult('✓ Sound created');

            // Step 3: Play
            addResult('Playing audio...');
            await sound.playAsync();
            addResult('✓ Audio playing!');

            // Step 4: Wait 2 seconds
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Step 5: Stop
            addResult('Stopping audio...');
            await sound.stopAsync();
            await sound.unloadAsync();
            addResult('✓ Audio stopped and unloaded');

            addResult(`✅ SUCCESS: ${name} works!`);
            Alert.alert('Success!', `${name} audio played successfully!`);
        } catch (error) {
            addResult(`❌ ERROR: ${error.message}`, true);
            console.error('Full error:', error);
            Alert.alert('Error', `Failed to play ${name}: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const clearResults = () => {
        setTestResults([]);
    };

    const testAudioPermissions = async () => {
        addResult('Checking audio permissions...');
        try {
            const { status } = await Audio.requestPermissionsAsync();
            addResult(`Permission status: ${status}`);
            if (status === 'granted') {
                addResult('✓ Audio permissions granted');
            } else {
                addResult('❌ Audio permissions denied', true);
            }
        } catch (error) {
            addResult(`❌ Permission error: ${error.message}`, true);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backButton}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Audio Test</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Test Audio URLs</Text>
                {testUrls.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[styles.button, isLoading && styles.buttonDisabled]}
                        onPress={() => testAudioUrl(item.url, item.name)}
                        disabled={isLoading}
                    >
                        <Text style={styles.buttonText}>
                            {isLoading ? 'Testing...' : `Test ${item.name}`}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Other Tests</Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={testAudioPermissions}
                >
                    <Text style={styles.buttonText}>Check Permissions</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.button, styles.clearButton]}
                    onPress={clearResults}
                >
                    <Text style={styles.buttonText}>Clear Results</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.resultsSection}>
                <Text style={styles.sectionTitle}>Test Results</Text>
                <ScrollView style={styles.resultsScroll}>
                    {testResults.length === 0 ? (
                        <Text style={styles.noResults}>No tests run yet</Text>
                    ) : (
                        testResults.map((result, index) => (
                            <View key={index} style={styles.resultItem}>
                                <Text style={styles.resultTime}>{result.timestamp}</Text>
                                <Text
                                    style={[
                                        styles.resultText,
                                        result.isError && styles.errorText,
                                    ]}
                                >
                                    {result.message}
                                </Text>
                            </View>
                        ))
                    )}
                </ScrollView>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f2b1e',
        padding: 20,
    },
    header: {
        marginBottom: 20,
    },
    backButton: {
        color: '#7cb342',
        fontSize: 16,
        marginBottom: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 10,
    },
    button: {
        backgroundColor: '#7cb342',
        padding: 16,
        borderRadius: 12,
        marginBottom: 10,
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    clearButton: {
        backgroundColor: '#666',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
    resultsSection: {
        flex: 1,
        marginTop: 20,
    },
    resultsScroll: {
        flex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 12,
        padding: 10,
    },
    noResults: {
        color: '#999',
        textAlign: 'center',
        padding: 20,
    },
    resultItem: {
        marginBottom: 8,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    resultTime: {
        color: '#999',
        fontSize: 12,
        marginBottom: 2,
    },
    resultText: {
        color: '#fff',
        fontSize: 14,
    },
    errorText: {
        color: '#ff6b6b',
    },
});

export default AudioTestScreen;
