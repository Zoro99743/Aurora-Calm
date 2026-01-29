import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    Dimensions,
    ImageBackground
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useDownload } from '../context/DownloadContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ScreenWrapper from '../components/ScreenWrapper';
import { SIZES } from '../constants/theme';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

const DownloadsScreen = ({ navigation }) => {
    const {
        downloads,
        downloading,
        deleteDownload,
        getTotalSize,
        clearAllDownloads,
        getQuotaInfo
    } = useDownload();
    const { theme } = useTheme();
    const { isPremium } = useAuth();
    const [quota, setQuota] = useState({ used: 0, total: 5, isPremium: false });

    const totalSize = getTotalSize();

    useEffect(() => {
        if (getQuotaInfo) {
            setQuota(getQuotaInfo());
        }
    }, [downloads, isPremium]);

    const handleDelete = (downloadId, title) => {
        Alert.alert(
            'Delete Download',
            `Are you sure you want to delete "${title}"?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => deleteDownload(downloadId),
                },
            ]
        );
    };

    const handleClearAll = () => {
        if (downloads.length === 0) return;

        Alert.alert(
            'Clear All Downloads',
            'Are you sure you want to delete all downloaded content?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Clear All',
                    style: 'destructive',
                    onPress: clearAllDownloads,
                },
            ]
        );
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'meditation': return 'leaf';
            case 'sleep_story': return 'moon';
            case 'ambient': return 'musical-notes';
            default: return 'download';
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'meditation': return '#4ECDC4';
            case 'sleep_story': return '#A78BFA';
            case 'ambient': return '#FFD93D';
            default: return theme.colors.primary;
        }
    };

    const renderQuotaSection = () => {
        if (isPremium) {
            return (
                <LinearGradient
                    colors={['#1DB954', '#158a3d']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.quotaCard}
                >
                    <View style={styles.quotaHeader}>
                        <View style={styles.quotaIconPremium}>
                            <Ionicons name="infinite" size={24} color="#FFF" />
                        </View>
                        <View>
                            <Text style={styles.quotaTitlePremium}>Premium Storage</Text>
                            <Text style={styles.quotaSubPremium}>Unlimited downloads enabled</Text>
                        </View>
                    </View>
                </LinearGradient>
            );
        }

        const percentage = (quota.used / quota.total) * 100;
        const isFull = quota.used >= quota.total;

        return (
            <View style={[styles.quotaCard, { backgroundColor: theme.colors.surface + '80', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }]}>
                <View style={styles.quotaHeader}>
                    <View style={styles.quotaIconFree}>
                        <Ionicons name="cloud-download" size={20} color={theme.colors.text} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.quotaTitle, { color: theme.colors.text }]}>Free Storage</Text>
                        <Text style={[styles.quotaSub, { color: theme.colors.gray }]}>{quota.used} of {quota.total} items used</Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Payment')}>
                        <Text style={{ color: theme.colors.primary, fontWeight: 'bold' }}>Upgrade</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.quotaBarBg}>
                    <LinearGradient
                        colors={[theme.colors.primary, theme.colors.secondary]}
                        style={[styles.quotaBarFill, { width: `${percentage}%` }]}
                    />
                </View>
                {isFull && (
                    <Text style={styles.fullWarning}>Storage limit reached. Delete items or upgrade.</Text>
                )}
            </View>
        );
    };

    return (
        <ScreenWrapper showBackButton={false}>
            <LinearGradient
                colors={[theme.colors.background, theme.colors.surface]}
                style={styles.container}
            >
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Ionicons name="chevron-back" size={28} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        My Library
                    </Text>
                    <TouchableOpacity
                        onPress={handleClearAll}
                        style={styles.clearButton}
                        disabled={downloads.length === 0}
                    >
                        <Ionicons
                            name="trash-outline"
                            size={22}
                            color={downloads.length === 0 ? theme.colors.gray : '#FF6B6B'}
                        />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    style={styles.content}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {renderQuotaSection()}

                    {/* Storage Info Small */}
                    <View style={styles.storageInfoSmall}>
                        <Text style={{ color: theme.colors.gray, fontSize: 12 }}>
                            Total used: {totalSize.toFixed(1)} MB
                        </Text>
                    </View>

                    {/* Currently Downloading */}
                    {downloading.length > 0 && (
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                                Downloading...
                            </Text>
                            {downloading.map((id) => (
                                <View
                                    key={id}
                                    style={[
                                        styles.downloadCard,
                                        { backgroundColor: 'rgba(255,255,255,0.05)' },
                                    ]}
                                >
                                    <View style={[styles.typeIcon, { backgroundColor: theme.colors.primary + '20' }]}>
                                        <Ionicons name="download" size={20} color={theme.colors.primary} />
                                    </View>
                                    <View style={styles.cardContent}>
                                        <Text style={[styles.cardTitle, { color: theme.colors.text }]}>Processing...</Text>
                                        <View style={styles.progressBar}>
                                            <View style={[styles.progressFill, { backgroundColor: theme.colors.primary }]} />
                                        </View>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}

                    {/* Downloaded Items */}
                    {downloads.length > 0 ? (
                        <View style={styles.listContainer}>
                            {downloads.map((download) => (
                                <View
                                    key={download.id}
                                    style={[
                                        styles.downloadCard,
                                        { backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1 },
                                    ]}
                                >
                                    <View style={[styles.typeIcon, { backgroundColor: getTypeColor(download.contentType) + '20' }]}>
                                        <Ionicons
                                            name={getTypeIcon(download.contentType)}
                                            size={20}
                                            color={getTypeColor(download.contentType)}
                                        />
                                    </View>

                                    <View style={styles.cardContent}>
                                        <Text style={[styles.cardTitle, { color: theme.colors.text }]} numberOfLines={1}>
                                            {download.title}
                                        </Text>
                                        <Text style={[styles.cardSub, { color: theme.colors.gray }]}>
                                            {download.duration} min • {download.size.toFixed(1)} MB
                                        </Text>
                                    </View>

                                    <TouchableOpacity
                                        onPress={() => handleDelete(download.id, download.title)}
                                        style={styles.cardAction}
                                    >
                                        <Ionicons name="close-circle-outline" size={24} color={theme.colors.gray} />
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>
                    ) : (
                        <View style={styles.emptyState}>
                            <Ionicons
                                name="cloud-offline-outline"
                                size={64}
                                color={theme.colors.gray}
                                style={{ opacity: 0.5 }}
                            />
                            <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
                                No Downloads
                            </Text>
                            <Text style={[styles.emptyDesc, { color: theme.colors.gray }]}>
                                Save your favorite sessions to listen offline.
                            </Text>
                        </View>
                    )}
                </ScrollView>
            </LinearGradient>
        </ScreenWrapper>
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
        paddingHorizontal: SIZES.padding,
        paddingTop: 60,
        paddingBottom: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    clearButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        padding: SIZES.padding,
    },
    quotaCard: {
        borderRadius: 20,
        padding: 20,
        marginBottom: 10,
    },
    quotaHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        marginBottom: 10,
    },
    quotaIconPremium: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    quotaTitlePremium: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    quotaSubPremium: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
    },
    quotaIconFree: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    quotaTitle: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    quotaSub: {
        fontSize: 12,
    },
    quotaBarBg: {
        height: 6,
        backgroundColor: 'rgba(0,0,0,0.1)',
        borderRadius: 3,
        overflow: 'hidden',
        marginTop: 5,
    },
    quotaBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    fullWarning: {
        color: '#FF6B6B',
        fontSize: 12,
        marginTop: 8,
        fontWeight: 'bold',
    },
    storageInfoSmall: {
        alignItems: 'flex-end',
        marginBottom: 20,
        marginRight: 4,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    downloadCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
    },
    typeIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    cardSub: {
        fontSize: 12,
    },
    cardAction: {
        padding: 8,
    },
    progressBar: {
        height: 3,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 1.5,
        marginTop: 8,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        width: '60%', // animated in real app
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 60,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 8,
    },
    emptyDesc: {
        textAlign: 'center',
        width: '70%',
        lineHeight: 20,
    }
});

export default DownloadsScreen;
