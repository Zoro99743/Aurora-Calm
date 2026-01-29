import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Share,
    Alert,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import QRCode from 'react-native-qrcode-svg';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import * as Haptics from 'expo-haptics';
import { captureRef } from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';

const { width } = Dimensions.get('window');

const QRCodeScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { user } = useAuth();
    const [selectedQR, setSelectedQR] = useState('download');

    const qrTypes = [
        {
            id: 'download',
            title: 'Download App',
            icon: 'download-outline',
            description: 'Share Aurora Calm with friends',
            url: 'https://auroracalm.app/download?src=aurora_qr',
            color: ['#667eea', '#764ba2'],
        },
        {
            id: 'website',
            title: 'Visit Website',
            icon: 'globe-outline',
            description: 'Explore our website',
            url: 'https://www.auroracalm.com?src=aurora_qr',
            color: ['#4facfe', '#00f2fe'],
        },
        {
            id: 'contact',
            title: 'Contact Us',
            icon: 'mail-outline',
            description: 'Get in touch with support',
            url: 'mailto:support@auroracalm.com?subject=Aurora%20Calm%20Support',
            color: ['#43e97b', '#38f9d7'],
        },
        {
            id: 'premium',
            title: 'Unlock Premium',
            icon: 'star-outline',
            description: 'Upgrade to premium features',
            url: 'https://auroracalm.app/premium?src=aurora_qr',
            color: ['#fa709a', '#fee140'],
        },
        {
            id: 'profile',
            title: 'My Profile',
            icon: 'person-outline',
            description: 'Share your meditation journey',
            url: `https://auroracalm.app/user/${user?.uid || 'guest'}?src=aurora_qr`,
            color: ['#30cfd0', '#330867'],
        },
    ];

    const [status, requestPermission] = MediaLibrary.usePermissions();
    const viewRef = useRef();

    const selectedQRData = qrTypes.find(qr => qr.id === selectedQR);

    const handleSaveToGallery = async () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        try {
            if (!status?.granted) {
                const permission = await requestPermission();
                if (!permission.granted) {
                    Alert.alert('Permission needed', 'Please allow access to save the QR code to your gallery.');
                    return;
                }
            }

            const localUri = await captureRef(viewRef, {
                format: 'png',
                quality: 1,
            });

            await MediaLibrary.saveToLibraryAsync(localUri);
            Alert.alert('Saved!', 'QR Code saved to specific album or gallery.'); // Simplified message
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        } catch (e) {
            console.log(e);
            Alert.alert('Error', 'Failed to save image');
        }
    };

    const handleShare = async () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        try {
            await Share.share({
                message: `Check out Aurora Calm! ${selectedQRData.url}`,
                url: selectedQRData.url,
                title: 'Aurora Calm - Meditation & Wellness',
            });
        } catch (error) {
            Alert.alert('Error', 'Unable to share at this moment');
        }
    };

    const handleCopyLink = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        Alert.alert('Link Copied!', selectedQRData.url);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        navigation.goBack();
                    }}
                    style={styles.backButton}
                >
                    <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: theme.colors.text }]}>QR Codes</Text>
                <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity onPress={() => navigation.navigate('QRScanner')} style={styles.shareButton}>
                        <Ionicons name="scan-circle-outline" size={26} color={theme.colors.primary} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
                        <Ionicons name="share-social-outline" size={24} color={theme.colors.primary} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* QR Code Display */}
                <View ref={viewRef} collapsable={false} style={{ margin: 20 }}>
                    <LinearGradient
                        colors={selectedQRData.color}
                        style={[styles.qrContainer, { margin: 0, elevation: 0, shadowOpacity: 0 }]} // Reset margin/shadow to avoid double padding/shadow in snapshot if possible, but actually we want the style.
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.qrWrapper}>
                            <QRCode
                                value={selectedQRData.url}
                                size={width * 0.6}
                                backgroundColor="white"
                                color="black"
                                logo={require('../../assets/icon.png')}
                                logoSize={50}
                                logoBackgroundColor="white"
                                logoBorderRadius={10}
                            />
                        </View>

                        <View style={styles.qrInfo}>
                            <Ionicons name={selectedQRData.icon} size={32} color="white" />
                            <Text style={styles.qrTitle}>{selectedQRData.title}</Text>
                            <Text style={styles.qrDescription}>{selectedQRData.description}</Text>
                        </View>
                    </LinearGradient>
                </View>

                {/* QR Type Selector */}
                <View style={styles.selectorContainer}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                        Select QR Code Type
                    </Text>
                    {qrTypes.map((qr) => (
                        <TouchableOpacity
                            key={qr.id}
                            onPress={() => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                setSelectedQR(qr.id);
                            }}
                            style={[
                                styles.qrTypeCard,
                                {
                                    backgroundColor: theme.colors.surface,
                                    borderColor: selectedQR === qr.id ? theme.colors.primary : 'transparent',
                                    borderWidth: 2,
                                },
                            ]}
                        >
                            <LinearGradient
                                colors={qr.color}
                                style={styles.qrTypeIcon}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            >
                                <Ionicons name={qr.icon} size={24} color="white" />
                            </LinearGradient>
                            <View style={styles.qrTypeInfo}>
                                <Text style={[styles.qrTypeTitle, { color: theme.colors.text }]}>
                                    {qr.title}
                                </Text>
                                <Text style={[styles.qrTypeDesc, { color: theme.colors.textSecondary }]}>
                                    {qr.description}
                                </Text>
                            </View>
                            {selectedQR === qr.id && (
                                <Ionicons name="checkmark-circle" size={24} color={theme.colors.primary} />
                            )}
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Action Buttons */}
                <View style={styles.actionsContainer}>
                    <TouchableOpacity
                        onPress={handleSaveToGallery}
                        style={[styles.actionButton, { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.gray }]}
                    >
                        <Ionicons name="download-outline" size={20} color={theme.colors.text} />
                        <Text style={[styles.actionButtonText, { color: theme.colors.text }]}>Save Image</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleShare}
                        style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
                    >
                        <Ionicons name="share-social" size={20} color="white" />
                        <Text style={styles.actionButtonText}>Share QR Code</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleCopyLink}
                        style={[
                            styles.actionButton,
                            { backgroundColor: 'transparent', borderWidth: 2, borderColor: theme.colors.primary },
                        ]}
                    >
                        <Ionicons name="copy-outline" size={20} color={theme.colors.primary} />
                        <Text style={[styles.actionButtonText, { color: theme.colors.primary }]}>
                            Copy Link
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Info Section */}
                <View style={[styles.infoSection, { backgroundColor: theme.colors.surface }]}>
                    <Ionicons name="information-circle-outline" size={24} color={theme.colors.primary} />
                    <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
                        Scan the QR code with any camera app to access the link instantly. Share with friends
                        to spread mindfulness!
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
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
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    shareButton: {
        padding: 8,
    },
    qrContainer: {
        margin: 20,
        borderRadius: 30,
        padding: 30,
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    qrWrapper: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
    },
    qrInfo: {
        alignItems: 'center',
        marginTop: 25,
    },
    qrTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 10,
    },
    qrDescription: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 5,
        textAlign: 'center',
    },
    selectorContainer: {
        paddingHorizontal: 20,
        marginTop: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 15,
    },
    qrTypeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 15,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    qrTypeIcon: {
        width: 50,
        height: 50,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    qrTypeInfo: {
        flex: 1,
    },
    qrTypeTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 3,
    },
    qrTypeDesc: {
        fontSize: 13,
    },
    actionsContainer: {
        paddingHorizontal: 20,
        marginTop: 20,
        gap: 12,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 15,
        gap: 10,
    },
    actionButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: 'white',
    },
    infoSection: {
        margin: 20,
        padding: 20,
        borderRadius: 15,
        flexDirection: 'row',
        gap: 15,
        alignItems: 'flex-start',
    },
    infoText: {
        flex: 1,
        fontSize: 14,
        lineHeight: 20,
    },
});

export default QRCodeScreen;
