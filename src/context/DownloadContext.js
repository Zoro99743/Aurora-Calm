import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const DownloadContext = createContext();

export const useDownload = () => {
    const context = useContext(DownloadContext);
    if (!context) {
        throw new Error('useDownload must be used within a DownloadProvider');
    }
    return context;
};

const DOWNLOAD_STORAGE_KEY = '@aurora_calm_downloads';
const FREE_DOWNLOAD_QUOTA = 5;

export const DownloadProvider = ({ children, isPremium = false }) => {
    const [downloads, setDownloads] = useState([]);
    const [downloading, setDownloading] = useState([]);
    const [loading, setLoading] = useState(true);
    const [quotaExceeded, setQuotaExceeded] = useState(false);

    useEffect(() => {
        loadDownloads();
    }, []);

    const loadDownloads = async () => {
        try {
            const stored = await AsyncStorage.getItem(DOWNLOAD_STORAGE_KEY);
            if (stored) {
                setDownloads(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Error loading downloads:', error);
        } finally {
            setLoading(false);
        }
    };

    const saveDownloads = async (newDownloads) => {
        try {
            await AsyncStorage.setItem(DOWNLOAD_STORAGE_KEY, JSON.stringify(newDownloads));
        } catch (error) {
            console.error('Error saving downloads:', error);
        }
    };

    const downloadContent = async (contentId, contentType, title, duration, onUpgradeNeeded) => {
        // Check quota for free users
        if (!isPremium && downloads.length >= FREE_DOWNLOAD_QUOTA) {
            setQuotaExceeded(true);

            // Show upgrade alert
            Alert.alert(
                "Download Limit Reached",
                `Free users can download up to ${FREE_DOWNLOAD_QUOTA} items. Upgrade to Premium for unlimited downloads!`,
                [
                    { text: "Maybe Later", style: "cancel" },
                    {
                        text: "Upgrade to Premium",
                        onPress: () => {
                            if (onUpgradeNeeded) {
                                onUpgradeNeeded();
                            }
                        }
                    }
                ]
            );
            return null;
        }

        // Simulate download process
        const downloadId = Date.now().toString();

        setDownloading((prev) => [...prev, downloadId]);

        // Simulate download delay
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const newDownload = {
            id: downloadId,
            contentId,
            contentType, // 'meditation', 'sleep_story', 'ambient'
            title,
            duration,
            downloadedAt: new Date().toISOString(),
            size: Math.floor(duration * 0.5), // Simulate MB size
        };

        const updated = [...downloads, newDownload];
        setDownloads(updated);
        await saveDownloads(updated);

        setDownloading((prev) => prev.filter((id) => id !== downloadId));
        setQuotaExceeded(false);

        return newDownload;
    };

    const deleteDownload = async (downloadId) => {
        const updated = downloads.filter((d) => d.id !== downloadId);
        setDownloads(updated);
        await saveDownloads(updated);
    };

    const isDownloaded = (contentId) => {
        return downloads.some((d) => d.contentId === contentId);
    };

    const getDownloadedContent = (contentType) => {
        if (contentType) {
            return downloads.filter((d) => d.contentType === contentType);
        }
        return downloads;
    };

    const getTotalSize = () => {
        return downloads.reduce((sum, d) => sum + (d.size || 0), 0);
    };

    const clearAllDownloads = async () => {
        setDownloads([]);
        await saveDownloads([]);
    };

    const getQuotaInfo = () => {
        return {
            used: downloads.length,
            total: isPremium ? 'Unlimited' : FREE_DOWNLOAD_QUOTA,
            remaining: isPremium ? 'Unlimited' : Math.max(0, FREE_DOWNLOAD_QUOTA - downloads.length),
            isPremium,
        };
    };

    const value = {
        downloads,
        downloading,
        loading,
        downloadContent,
        deleteDownload,
        isDownloaded,
        getDownloadedContent,
        getTotalSize,
        clearAllDownloads,
        quotaExceeded,
        getQuotaInfo,
    };

    return (
        <DownloadContext.Provider value={value}>{children}</DownloadContext.Provider>
    );
};
