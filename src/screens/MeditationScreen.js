import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    Alert,
    TextInput,
    Dimensions,
    Modal,
    Animated,
    ImageBackground,
    useWindowDimensions
} from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import MotionDetectionService from '../services/MotionDetectionService';
import * as DocumentPicker from 'expo-document-picker';
import { startTransition } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSession } from '../context/SessionContext';
import EnhancedMusicPlayer from '../components/EnhancedMusicPlayer';
import { BlurView } from 'expo-blur';
import { YouTubeService } from '../services/YouTubeService';
import { useAchievement } from '../context/AchievementContext';
import AchievementUnlockedModal from '../components/AchievementUnlockedModal';

const CATEGORIES = ['All', 'Sleep', 'Focus', 'Anxiety', 'Nature', 'YouTube', 'Custom'];


// ... (Sound array is huge, let's skip replacing it if I can target around it. Wait, I need to remove the top level constants first)


const SOUNDS = [
    { id: '1', title: 'Rainfall', category: 'Nature', duration: '10 min', image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=500&q=80', premium: false, trending: true, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { id: '2', title: 'Forest Birds', category: 'Nature', duration: '15 min', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&q=80', premium: false, trending: false, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
    { id: '3', title: 'Deep Sleep', category: 'Sleep', duration: '45 min', image: 'https://images.unsplash.com/photo-1511296933631-18b1f0a08811?w=500&q=80', premium: true, trending: true, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
    { id: '4', title: 'Focus Flow', category: 'Focus', duration: '30 min', image: 'https://images.unsplash.com/photo-1499750310159-5b5f38e31638?w=500&q=80', premium: true, trending: false, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
    { id: '5', title: 'Anxiety Relief', category: 'Anxiety', duration: '20 min', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80', premium: false, trending: true, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
    { id: '6', title: 'Zen Garden', category: 'Nature', duration: '60 min', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=500&q=80', premium: true, trending: false, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
    { id: '7', title: 'Ocean Waves', category: 'Nature', duration: '25 min', image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=500&q=80', premium: false, trending: false, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' },
    { id: '8', title: 'Night Sky', category: 'Sleep', duration: '30 min', image: 'https://images.unsplash.com/photo-1532960401447-7dd05bef20b0?w=500&q=80', premium: true, trending: false, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
    { id: '9', title: 'Mountain Wind', category: 'Nature', duration: '20 min', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80', premium: false, trending: false, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3' },
    { id: '10', title: 'White Noise', category: 'Sleep', duration: '60 min', image: 'https://images.unsplash.com/photo-1520034475321-cbe63696469a?w=500&q=80', premium: true, trending: false, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3' },
    { id: '11', title: 'Study Beats', category: 'Focus', duration: '45 min', image: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=500&q=80', premium: true, trending: true, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3' },
    { id: '12', title: 'Omami Chants', category: 'Anxiety', duration: '15 min', image: 'https://images.unsplash.com/photo-1599447421405-0ea1ad16c8f8?w=500&q=80', premium: true, trending: false, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3' },
];

const MeditationScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { isPremium } = useAuth();
    const { addSession } = useSession();
    const { logSession: logAchievementSession } = useAchievement();
    const { width } = useWindowDimensions();

    const getNumColumns = () => {
        if (width > 1200) return 6;
        if (width > 900) return 5;
        if (width > 600) return 3;
        return 2;
    };

    const numColumns = getNumColumns();
    const GAP = SIZES.padding;
    const availableWidth = width - (SIZES.padding * 2) - (GAP * (numColumns - 1));
    const cardWidth = availableWidth / numColumns;

    // State
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [playingId, setPlayingId] = useState(null);
    const [currentSource, setCurrentSource] = useState(null);
    const [motionState, setMotionState] = useState('STILL');
    const [customSounds, setCustomSounds] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredSounds, setFilteredSounds] = useState(SOUNDS);
    const [youtubeVideos, setYoutubeVideos] = useState([]);
    const [isPlayerVisible, setIsPlayerVisible] = useState(false);
    const [unlockedAchievement, setUnlockedAchievement] = useState(null);

    // Audio Hooks
    const player = useAudioPlayer(currentSource, { updateInterval: 500 });
    const status = useAudioPlayerStatus(player);

    const startTimeRef = useRef(null);

    // Derived state from status
    const isPlaying = status.playing;
    const duration = status.duration || 0; // In seconds, default to 0
    const position = status.currentTime || 0; // In seconds, default to 0

    // Autoplay when source changes to a valid source
    useEffect(() => {
        if (currentSource && player && !currentSource.startsWith('http')) {
            // Basic check - if it's a file path or direct URL, play. 
            // Logic simplified for brevity, real app might need more checks
            player.play();
        } else if (currentSource && player) {
            player.play();
        }
    }, [currentSource, player]);

    useEffect(() => {
        if (playingId) {
            MotionDetectionService.start('meditation', (state) => {
                setMotionState(state);
            });
        } else {
            MotionDetectionService.stop();
        }
        return () => MotionDetectionService.stop();
    }, [playingId]);

    useEffect(() => {
        const loadContent = async () => {
            let result = [...SOUNDS, ...customSounds];

            if (selectedCategory === 'YouTube' || searchQuery.length > 2) {
                // If YouTube category is selected or searching, fetch from YouTube
                // We'll only fetch if we don't have results or if search changed
                // For simplicity, let's just fetch if query exists or category is YT
                const query = searchQuery || 'meditation music';
                const videos = await YouTubeService.searchVideos(query);

                if (videos.length > 0) {
                    setYoutubeVideos(videos);
                    if (selectedCategory === 'YouTube') {
                        result = videos;
                    } else {
                        // If searching in "All", append YouTube results
                        result = [...result, ...videos];
                    }
                } else if (selectedCategory === 'YouTube') {
                    // If no results and in YouTube category, show empty or cached
                    result = youtubeVideos.length > 0 ? youtubeVideos : [];
                }
            }

            if (selectedCategory !== 'All' && selectedCategory !== 'YouTube') {
                result = result.filter(s => s.category === selectedCategory);
            }

            // Local filtering for non-YouTube items if not searching (YouTube search is handled above)
            if (searchQuery && selectedCategory !== 'YouTube') {
                // For local items
                result = result.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()) || s.category === 'YouTube');
            }

            setFilteredSounds(result);
        };

        // Debounce slightly to avoid rapid API calls
        const timeoutId = setTimeout(() => {
            loadContent();
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [selectedCategory, searchQuery, customSounds]);

    const handleAddCustomSound = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({ type: 'audio/*', copyToCacheDirectory: true });
            if (!result.canceled && result.assets && result.assets.length > 0) {
                const file = result.assets[0];
                const newSound = {
                    id: `custom-${Date.now()}`,
                    title: file.name.replace(/\.[^/.]+$/, ""),
                    category: 'Custom',
                    duration: 'Custom',
                    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&q=80',
                    premium: false,
                    trending: false,
                    url: file.uri
                };
                setCustomSounds(prev => [...prev, newSound]);
                Alert.alert("Success", "Custom song added to your list!");
                setSelectedCategory('Custom');
            }
        } catch (err) {
            console.error("Error picking document:", err);
            Alert.alert("Error", "Failed to pick audio file.");
        }
    };

    const logSession = async () => {
        if (startTimeRef.current) {
            const durationSec = (Date.now() - startTimeRef.current) / 1000;
            if (durationSec > 10) {
                const minutes = Math.ceil(durationSec / 60);
                addSession(minutes, 'Meditation');

                try {
                    const unlocked = await logAchievementSession(minutes, 'meditation');
                    if (unlocked && unlocked.length > 0) {
                        setUnlockedAchievement(unlocked[0]);
                    }
                } catch (error) {
                    console.error('Error logging achievement:', error);
                }
            }
            startTimeRef.current = null;
        }
    };

    useEffect(() => {
        return () => {
            // Cleanup on unmount
            if (startTimeRef.current) logSession();
        };
    }, []);

    const handlePlaySound = async (item) => {
        if (item.isSpotify) {
            if (player && isPlaying) {
                player.pause();
                logSession();
            }
            SpotifyService.openSpotify(item.deepLink, item.webLink);
            return;
        }

        if (item.isYouTube) {
            if (player && isPlaying) {
                player.pause();
                logSession();
            }
            YouTubeService.openYouTube(item.id);
            return;
        }

        if (item.premium && !isPremium) {
            Alert.alert("Premium Content", "Upgrade to Aurora Premium to unlock this deep meditation session.", [
                { text: "Later", style: "cancel" },
                { text: "Store", onPress: () => navigation.navigate('Payment') }
            ]);
            return;
        }

        // If clicking same song, just open player
        if (playingId === item.id) {
            setIsPlayerVisible(true);
            return;
        }

        // Switching songs
        if (currentSource) {
            logSession();
        }

        setCurrentSource(item.url);
        setPlayingId(item.id);
        setIsPlayerVisible(true);
        startTimeRef.current = Date.now();
    };

    const handlePlayPause = () => {
        if (player) {
            if (isPlaying) {
                player.pause();
            } else {
                player.play();
            }
        }
    };

    const handleSeek = (value) => {
        if (player) {
            player.seekTo(value);
        }
    };

    const renderCategoryItem = ({ item }) => (
        <TouchableOpacity
            style={[
                styles.categoryChip,
                selectedCategory === item && styles.categoryChipActive,
                { borderColor: selectedCategory === item ? theme.colors.primary : 'rgba(255,255,255,0.1)' }
            ]}
            onPress={() => setSelectedCategory(item)}
        >
            <Text style={[
                styles.categoryText,
                { color: selectedCategory === item ? '#FFF' : theme.colors.text }
            ]}>
                {item}
            </Text>
        </TouchableOpacity>
    );

    const renderGridItem = ({ item }) => {
        const isPlayingThis = playingId === item.id;
        return (
            <TouchableOpacity
                style={[styles.gridCard, { width: cardWidth, height: cardWidth * 1.2 }]}
                onPress={() => handlePlaySound(item)}
                activeOpacity={0.9}
            >
                <ImageBackground source={{ uri: item.image }} style={styles.gridImage} imageStyle={{ borderRadius: SIZES.radius }}>
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.gridOverlay}
                    >
                        <View style={styles.gridContent}>
                            <Text style={styles.gridTitle} numberOfLines={1}>{item.title}</Text>
                            <Text style={styles.gridSubtitle}>{item.duration}</Text>
                        </View>
                        {item.premium && (
                            <BlurView intensity={20} tint="dark" style={styles.premiumBadge}>
                                <Ionicons name="lock-closed" size={12} color="#FFD700" />
                            </BlurView>
                        )}
                        {item.isSpotify && (
                            <View style={[styles.premiumBadge, { backgroundColor: '#1DB954' }]}>
                                <Ionicons name="logo-spotify" size={12} color="#FFF" />
                            </View>
                        )}
                        {isPlayingThis && (
                            <View style={[styles.playingBadge, { backgroundColor: theme.colors.primary }]}>
                                <Ionicons name="musical-notes" size={12} color="#FFF" />
                            </View>
                        )}
                    </LinearGradient>
                </ImageBackground>
            </TouchableOpacity>
        );
    };

    return (
        <ScreenWrapper style={styles.container}>
            {/* Main Content */}
            <FlatList
                key={numColumns}
                data={filteredSounds}
                renderItem={renderGridItem}
                keyExtractor={item => item.id}
                numColumns={numColumns}
                columnWrapperStyle={{ gap: SIZES.padding }}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View>
                        <View style={styles.header}>
                            <Text style={[styles.title, { color: theme.colors.text }]}>Meditation</Text>
                            <Text style={[styles.subtitle, { color: theme.colors.text }]}>Find your inner peace.</Text>
                        </View>

                        {/* Search Bar */}
                        <View style={[styles.searchContainer, { backgroundColor: theme.colors.surface }]}>
                            <Ionicons name="search" size={20} color={theme.colors.gray} />
                            <TextInput
                                style={[styles.searchInput, { color: theme.colors.text }]}
                                placeholder="Search sounds..."
                                placeholderTextColor={theme.colors.gray}
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                            />
                        </View>

                        {/* Categories */}
                        <View style={styles.categoryContainer}>
                            <FlatList
                                data={CATEGORIES}
                                renderItem={renderCategoryItem}
                                keyExtractor={item => item}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.categoryList}
                            />
                        </View>

                        {/* Custom Song Button */}
                        {(selectedCategory === 'All' || selectedCategory === 'Custom') && (
                            <TouchableOpacity style={styles.addSongButton} onPress={handleAddCustomSound}>
                                <Ionicons name="add-circle" size={24} color="#FFF" />
                                <Text style={styles.addSongText}>Add Custom Song</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                }
            />

            {/* Mini Player (Bottom Bar) */}
            {playingId && !isPlayerVisible && (
                <TouchableOpacity
                    style={[styles.miniPlayer, { backgroundColor: theme.colors.surface }]}
                    onPress={() => setIsPlayerVisible(true)}
                    activeOpacity={0.9}
                >
                    <View style={[styles.progressBar, { backgroundColor: theme.colors.primary + '30' }]}>
                        <View style={[styles.progressFill, { backgroundColor: theme.colors.primary, width: `${duration > 0 ? (position / duration) * 100 : 0}%` }]} />
                    </View>
                    <View style={styles.miniPlayerContent}>
                        <Image
                            source={{ uri: SOUNDS.find(s => s.id === playingId)?.image }}
                            style={styles.miniPlayerImage}
                        />
                        <View style={styles.miniPlayerText}>
                            <Text style={[styles.miniPlayerTitle, { color: theme.colors.text }]}>
                                {SOUNDS.find(s => s.id === playingId)?.title}
                            </Text>
                            <Text style={[styles.miniPlayerSub, { color: theme.colors.gray }]}>
                                {isPlaying ? 'Now Playing' : 'Paused'}
                            </Text>
                        </View>
                        <TouchableOpacity onPress={handlePlayPause} style={styles.playPauseBtn}>
                            <Ionicons name={isPlaying ? "pause" : "play"} size={28} color={theme.colors.primary} />
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            )}

            {/* Full Screen Player Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={isPlayerVisible}
                onRequestClose={() => setIsPlayerVisible(false)}
            >
                <EnhancedMusicPlayer
                    track={SOUNDS.find(s => s.id === playingId)}
                    isPlaying={isPlaying}
                    onPlayPause={handlePlayPause}
                    onClose={() => setIsPlayerVisible(false)}
                    currentTime={position}
                    duration={duration}
                    onSeek={handleSeek}
                    showMotionDetection={true}
                    motionState={motionState}
                    onNext={() => { }}
                    onPrevious={() => { }}
                />
            </Modal>

            <AchievementUnlockedModal
                visible={!!unlockedAchievement}
                achievement={unlockedAchievement}
                onClose={() => setUnlockedAchievement(null)}
            />
        </ScreenWrapper >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: SIZES.padding,
        paddingBottom: SIZES.small,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        letterSpacing: -1,
    },
    subtitle: {
        fontSize: 16,
        opacity: 0.7,
        marginTop: 4,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: SIZES.padding,
        marginBottom: SIZES.medium,
        paddingHorizontal: 15,
        height: 50,
        borderRadius: 25,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
    },
    categoryContainer: {
        marginBottom: 20,
    },
    categoryList: {
        paddingHorizontal: SIZES.padding,
        gap: 10,
    },
    categoryChip: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        borderWidth: 1,
        backgroundColor: 'transparent',
    },
    categoryChipActive: {
        backgroundColor: '#1DB954',
        borderWidth: 0,
    },
    categoryText: {
        fontWeight: '600',
        fontSize: 14,
    },
    addSongButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1DB954',
        marginHorizontal: SIZES.padding,
        marginBottom: 20,
        padding: 14,
        borderRadius: 25,
        gap: 8,
        shadowColor: '#1DB954',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    addSongText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    list: {
        paddingBottom: 100,
    },
    columnWrapper: {
        paddingHorizontal: SIZES.padding,
        justifyContent: 'space-between',
    },
    gridCard: {
        // width and height are handled inline
        borderRadius: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    gridImage: {
        width: '100%',
        height: '100%',
        justifyContent: 'flex-end',
    },
    gridOverlay: {
        padding: 15,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    gridContent: {
        zIndex: 1,
    },
    gridTitle: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    gridSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
    },
    premiumBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        padding: 6,
        borderRadius: 12,
        overflow: 'hidden',
    },
    playingBadge: {
        position: 'absolute',
        top: 10,
        left: 10,
        padding: 6,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    miniPlayer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        height: 70,
        borderRadius: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
        overflow: 'hidden',
    },
    progressBar: {
        height: 2,
        width: '100%',
    },
    progressFill: {
        height: '100%',
    },
    miniPlayerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        height: 68,
    },
    miniPlayerImage: {
        width: 45,
        height: 45,
        borderRadius: 8,
        marginRight: 12,
    },
    miniPlayerText: {
        flex: 1,
    },
    miniPlayerTitle: {
        fontWeight: 'bold',
        fontSize: 14,
        marginBottom: 2,
    },
    miniPlayerSub: {
        fontSize: 12,
    },
    playPauseBtn: {
        padding: 5,
    }
});

export default MeditationScreen;
