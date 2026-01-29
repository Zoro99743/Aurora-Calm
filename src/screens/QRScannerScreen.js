import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, Linking } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import * as Haptics from 'expo-haptics';

export default function QRScannerScreen({ navigation }) {
    const { theme } = useTheme();
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    if (!permission) {
        // Camera permissions are still loading
        return <View style={[styles.container, { backgroundColor: theme.colors.background }]} />;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center', padding: 20 }]}>
                <Ionicons name="camera-outline" size={80} color={theme.colors.textSecondary} style={{ marginBottom: 20 }} />
                <Text style={[styles.message, { color: theme.colors.text }]}>We need your permission to show the camera</Text>
                <TouchableOpacity
                    onPress={requestPermission}
                    style={[styles.button, { backgroundColor: theme.colors.primary, marginTop: 20 }]}
                >
                    <Text style={styles.buttonText}>Grant Permission</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{ marginTop: 20 }}
                >
                    <Text style={{ color: theme.colors.textSecondary }}>Cancel</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const handleBarCodeScanned = ({ type, data }) => {
        if (scanned) return;
        setScanned(true);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        // Validation: Check if it's an internal Aurora Calm QR
        const isValidQR = data.includes('auroracalm.app') ||
            data.includes('auroracalm.com') ||
            data.includes('src=aurora_qr') ||
            data.startsWith('mailto:support@auroracalm.com');

        if (!isValidQR) {
            Alert.alert(
                'Invalid QR Code',
                'This QR code is not recognized by Aurora Calm. Please scan a valid Aurora Calm QR code.',
                [
                    {
                        text: 'OK',
                        onPress: () => setScanned(false)
                    }
                ]
            );
            return;
        }

        // Check if it's a URL
        // Check if it's an internal Aurora Calm URL
        if (data.includes('auroracalm.app') || data.includes('auroracalm.com')) {
            let targetScreen = '';
            let params = {};
            let actionText = 'View Content';

            if (data.includes('/download')) {
                // Navigate to Downloads (or maybe Store?)
                targetScreen = 'Downloads';
                actionText = 'Go to Downloads';
            } else if (data.includes('/premium')) {
                targetScreen = 'Payment';
                actionText = 'Unlock Premium';
            } else if (data.includes('/user/')) {
                targetScreen = 'Profile'; // In a real app we'd pass the ID: data.split('/user/')[1]
                actionText = 'View Profile';
            } else {
                // Default fallback (Website)
                // For website we might still want to open browser if it's just home page
                // But let's keep it consistent
                targetScreen = 'Home';
                actionText = 'Go Home';
            }

            if (targetScreen) {
                Alert.alert(
                    'Aurora Calm Link',
                    `Found: ${actionText}`,
                    [
                        {
                            text: 'Cancel',
                            onPress: () => setScanned(false),
                            style: 'cancel'
                        },
                        {
                            text: actionText,
                            onPress: () => {
                                navigation.navigate(targetScreen, params);
                                // We don't verify if navigation was successful, just go back.
                                // Actually navigation might stack, so maybe not goBack? 
                                // But usually scanner is a modal or stack item so we might want to pop AFTER nav?
                                // navigating pushes to stack, so we are fine.
                            }
                        }
                    ]
                );
                return;
            }
        }

        // Fallback for standard URLs (external)
        if (data.startsWith('http') || data.startsWith('mailto:') || data.startsWith('tel:')) {
            Alert.alert(
                'External Link',
                `Full URL: ${data}`,
                [
                    {
                        text: 'Cancel',
                        onPress: () => setScanned(false),
                        style: 'cancel'
                    },
                    {
                        text: 'Open in Browser',
                        onPress: () => {
                            Linking.openURL(data).catch(err => {
                                Alert.alert('Error', 'Could not open link: ' + err.message);
                                setScanned(false);
                            });
                            navigation.goBack();
                        }
                    }
                ]
            );
        } else {
            // Just show text
            Alert.alert(
                'QR Code Scanned',
                data,
                [
                    {
                        text: 'Scan Again',
                        onPress: () => setScanned(false)
                    },
                    {
                        text: 'Done',
                        onPress: () => navigation.goBack()
                    }
                ]
            );
        }
    };

    return (
        <View style={styles.container}>
            <CameraView
                style={StyleSheet.absoluteFillObject}
                facing="back"
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                barcodeScannerSettings={{
                    barcodeTypes: ["qr"],
                }}
            />

            <SafeAreaView style={styles.overlay}>
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Ionicons name="close-circle" size={40} color="white" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Scan QR Code</Text>
                </View>

                <View style={styles.scanFrame}>
                    <View style={styles.frameCornerTopLeft} />
                    <View style={styles.frameCornerTopRight} />
                    <View style={styles.frameCornerBottomLeft} />
                    <View style={styles.frameCornerBottomRight} />
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Align QR code within the frame to scan</Text>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
        fontSize: 16,
    },
    button: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 10,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'transparent',
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
    },
    backButton: {
        marginRight: 15,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    scanFrame: {
        alignSelf: 'center',
        width: 250,
        height: 250,
        justifyContent: 'space-between',
    },
    footer: {
        padding: 40,
        alignItems: 'center',
    },
    footerText: {
        color: 'white',
        fontSize: 16,
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    // Frame corners
    frameCornerTopLeft: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: 40,
        height: 40,
        borderTopWidth: 4,
        borderLeftWidth: 4,
        borderColor: '#fff',
        borderTopLeftRadius: 20,
    },
    frameCornerTopRight: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: 40,
        height: 40,
        borderTopWidth: 4,
        borderRightWidth: 4,
        borderColor: '#fff',
        borderTopRightRadius: 20,
    },
    frameCornerBottomLeft: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: 40,
        height: 40,
        borderBottomWidth: 4,
        borderLeftWidth: 4,
        borderColor: '#fff',
        borderBottomLeftRadius: 20,
    },
    frameCornerBottomRight: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 40,
        height: 40,
        borderBottomWidth: 4,
        borderRightWidth: 4,
        borderColor: '#fff',
        borderBottomRightRadius: 20,
    }
});
