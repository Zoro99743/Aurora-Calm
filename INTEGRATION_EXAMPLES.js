// Example: How to integrate EnhancedMusicPlayer into MeditationScreen
// This is a reference implementation - you can adapt it to your needs

import React, { useState, useEffect } from 'react';
import { View, Modal } from 'react-native';
import EnhancedMusicPlayer from '../components/EnhancedMusicPlayer';
import UpgradeModal from '../components/UpgradeModal';
import { useUser } from '../context/UserContext';

// In your MeditationScreen component:

const MeditationScreen = ({ navigation }) => {
    const { isPremium, activatePremium } = useUser();
    const [playingId, setPlayingId] = useState(null);
    const [currentTrack, setCurrentTrack] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showFullPlayer, setShowFullPlayer] = useState(false);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(100);
    const [motionState, setMotionState] = useState('STILL');

    // Handle track selection
    const handlePlaySound = async (item) => {
        // Check if premium content
        if (item.premium && !isPremium) {
            setShowUpgradeModal(true);
            return;
        }

        // Set current track and show full player
        setCurrentTrack(item);
        setPlayingId(item.id);
        setIsPlaying(true);
        setShowFullPlayer(true);

        // Load and play audio (your existing logic)
        // ...
    };

    // Handle upgrade
    const handleUpgrade = (planType) => {
        activatePremium(planType);
        setShowUpgradeModal(false);
        // Optionally play the track they wanted
        if (currentTrack) {
            handlePlaySound(currentTrack);
        }
    };

    return (
        <View style={{ flex: 1 }}>
            {/* Your existing meditation grid/list */}
            {/* ... */}

            {/* Replace mini player with full-screen enhanced player */}
            <Modal
                visible={showFullPlayer}
                animationType="slide"
                presentationStyle="fullScreen"
            >
                <EnhancedMusicPlayer
                    track={currentTrack}
                    isPlaying={isPlaying}
                    onPlayPause={() => setIsPlaying(!isPlaying)}
                    onNext={() => {
                        // Handle next track
                        const currentIndex = SOUNDS.findIndex(s => s.id === playingId);
                        const nextTrack = SOUNDS[currentIndex + 1];
                        if (nextTrack) {
                            handlePlaySound(nextTrack);
                        }
                    }}
                    onPrevious={() => {
                        // Handle previous track
                        const currentIndex = SOUNDS.findIndex(s => s.id === playingId);
                        const prevTrack = SOUNDS[currentIndex - 1];
                        if (prevTrack) {
                            handlePlaySound(prevTrack);
                        }
                    }}
                    onClose={() => {
                        setShowFullPlayer(false);
                        setIsPlaying(false);
                    }}
                    currentTime={currentTime}
                    duration={duration}
                    onSeek={(value) => {
                        setCurrentTime(value);
                        // Seek audio to this position
                    }}
                    showMotionDetection={true}
                    motionState={motionState}
                />
            </Modal>

            {/* Upgrade Modal */}
            <UpgradeModal
                visible={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                onUpgrade={handleUpgrade}
            />
        </View>
    );
};

export default MeditationScreen;

// ============================================
// ALTERNATIVE: Keep Mini Player + Full Player
// ============================================

// If you want to keep the mini player at the bottom
// and show full player on tap:

const MeditationScreenWithMiniPlayer = () => {
    const [showFullPlayer, setShowFullPlayer] = useState(false);

    return (
        <View style={{ flex: 1 }}>
            {/* Your content */}

            {/* Mini Player at bottom */}
            {playingId && !showFullPlayer && (
                <TouchableOpacity
                    style={styles.miniPlayer}
                    onPress={() => setShowFullPlayer(true)}
                >
                    <Image source={{ uri: currentTrack?.image }} />
                    <Text>{currentTrack?.title}</Text>
                    <TouchableOpacity onPress={() => setIsPlaying(!isPlaying)}>
                        <Ionicons
                            name={isPlaying ? 'pause' : 'play'}
                            size={24}
                        />
                    </TouchableOpacity>
                </TouchableOpacity>
            )}

            {/* Full Player Modal */}
            <Modal visible={showFullPlayer}>
                <EnhancedMusicPlayer
                    // ... props
                    onClose={() => setShowFullPlayer(false)}
                />
            </Modal>
        </View>
    );
};

// ============================================
// PREMIUM CONTENT LOCKING EXAMPLE
// ============================================

// Mark tracks as premium in your data:
const SOUNDS = [
    {
        id: '1',
        title: 'Rainfall',
        category: 'Nature',
        premium: false,  // Free
        image: 'https://...',
        url: 'https://...'
    },
    {
        id: '2',
        title: 'Deep Focus',
        category: 'Focus',
        premium: true,   // Premium only 🔒
        image: 'https://...',
        url: 'https://...'
    },
];

// Show lock icon on premium tracks:
const renderGridItem = ({ item }) => (
    <TouchableOpacity onPress={() => handlePlaySound(item)}>
        <Image source={{ uri: item.image }} />
        <Text>{item.title}</Text>

        {/* Premium lock badge */}
        {item.premium && !isPremium && (
            <View style={styles.lockBadge}>
                <Ionicons name="lock-closed" size={16} color="#FFD700" />
            </View>
        )}

        {/* Premium badge for premium users */}
        {item.premium && isPremium && (
            <View style={styles.premiumBadge}>
                <Ionicons name="diamond" size={16} color="#FFD700" />
            </View>
        )}
    </TouchableOpacity>
);

// ============================================
// DOWNLOAD WITH QUOTA CHECK
// ============================================

import { useDownload } from '../context/DownloadContext';

const handleDownload = async (track) => {
    const { downloadContent } = useDownload();

    const result = await downloadContent(
        track.id,
        'meditation',
        track.title,
        track.duration,
        () => setShowUpgradeModal(true) // Upgrade callback
    );

    if (result) {
        Alert.alert('Success', 'Track downloaded!');
    }
    // If quota exceeded, upgrade modal will show automatically
};

// ============================================
// SHOW QUOTA IN UI
// ============================================

import { useDownload } from '../context/DownloadContext';

const DownloadQuotaDisplay = () => {
    const { getQuotaInfo } = useDownload();
    const quota = getQuotaInfo();

    return (
        <View style={styles.quotaDisplay}>
            <Text>
                Downloads: {quota.used} / {quota.total}
            </Text>
            {!quota.isPremium && quota.remaining === 0 && (
                <TouchableOpacity onPress={() => setShowUpgradeModal(true)}>
                    <Text style={{ color: '#FFD700' }}>
                        Upgrade for unlimited downloads
                    </Text>
                </TouchableOpacity>
            )}
        </View>
    );
};
