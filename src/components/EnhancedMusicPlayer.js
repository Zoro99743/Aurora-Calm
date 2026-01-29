import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Animated,
    Dimensions,
    ImageBackground,
    Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import Slider from '@react-native-community/slider';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

const EnhancedMusicPlayer = ({
    track,
    isPlaying,
    onPlayPause,
    onNext,
    onPrevious,
    onClose,
    currentTime = 0,
    duration = 100,
    onSeek,
    showMotionDetection = false,
    motionState = 'STILL',
    style,
}) => {
    const { theme } = useTheme();
    const [pulseAnim] = useState(new Animated.Value(1));

    useEffect(() => {
        if (isPlaying) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.05,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        } else {
            pulseAnim.setValue(1);
        }
    }, [isPlaying]);

    const formatTime = (seconds) => {
        if (!seconds && seconds !== 0) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <View style={[styles.container, style]}>
            {/* Immersive Background */}
            <ImageBackground
                source={{ uri: track?.image }}
                style={styles.backgroundImage}
                blurRadius={Platform.OS === 'android' ? 20 : 0} // Native blur for Android
            >
                {/* BlurView for iOS/Web and darkening overlay for all */}
                <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill}>
                    <LinearGradient
                        colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.8)']}
                        style={styles.gradientOverlay}
                    >
                        {/* Header */}
                        <View style={styles.header}>
                            <TouchableOpacity onPress={onClose} style={styles.iconButton}>
                                <Ionicons name="chevron-down" size={28} color="#FFF" />
                            </TouchableOpacity>
                            <Text style={styles.headerTitle}>Now Playing</Text>
                            <TouchableOpacity style={styles.iconButton}>
                                <Ionicons name="ellipsis-horizontal" size={24} color="#FFF" />
                            </TouchableOpacity>
                        </View>

                        {/* Main Content */}
                        <View style={styles.contentContainer}>
                            {/* Album Art */}
                            <Animated.View
                                style={[
                                    styles.artworkWrapper,
                                    {
                                        transform: [{ scale: pulseAnim }],
                                    },
                                ]}
                            >
                                <Image
                                    source={{ uri: track?.image }}
                                    style={styles.artwork}
                                    resizeMode="cover"
                                />
                                {isPlaying && (
                                    <View style={styles.playingIndicator}>
                                        <Ionicons name="musical-notes" size={24} color={theme.colors.primary} />
                                    </View>
                                )}
                            </Animated.View>

                            {/* Track Info */}
                            <View style={styles.trackInfo}>
                                <Text style={styles.trackTitle} numberOfLines={1}>
                                    {track?.title || 'Unknown Track'}
                                </Text>
                                <Text style={styles.trackArtist} numberOfLines={1}>
                                    {track?.category || 'Meditation'}
                                </Text>
                            </View>

                            {/* Motion Indicator */}
                            {showMotionDetection && (
                                <View style={[
                                    styles.motionTag,
                                    { backgroundColor: motionState === 'STILL' ? 'rgba(29, 185, 84, 0.2)' : 'rgba(255, 141, 0, 0.2)' }
                                ]}>
                                    <Ionicons
                                        name={motionState === 'STILL' ? 'leaf' : 'body'}
                                        size={16}
                                        color={motionState === 'STILL' ? '#1DB954' : '#FF8D00'}
                                    />
                                    <Text style={[
                                        styles.motionText,
                                        { color: motionState === 'STILL' ? '#1DB954' : '#FF8D00' }
                                    ]}>
                                        {motionState === 'STILL' ? 'Deep Focusing' : 'Movement Detected'}
                                    </Text>
                                </View>
                            )}

                            {/* Progress */}
                            <View style={styles.progressContainer}>
                                <Slider
                                    style={styles.slider}
                                    minimumValue={0}
                                    maximumValue={duration}
                                    value={currentTime}
                                    onValueChange={onSeek}
                                    minimumTrackTintColor={theme.colors.primary}
                                    maximumTrackTintColor="rgba(255,255,255,0.3)"
                                    thumbTintColor={theme.colors.primary}
                                />
                                <View style={styles.timeContainer}>
                                    <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
                                    <Text style={styles.timeText}>{formatTime(duration)}</Text>
                                </View>
                            </View>

                            {/* Main Controls */}
                            <View style={styles.controls}>
                                <TouchableOpacity onPress={onPrevious} style={styles.secondaryControl}>
                                    <Ionicons name="play-skip-back" size={32} color="#FFF" />
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={onPlayPause}
                                    style={[styles.playButton, { backgroundColor: theme.colors.primary }]}
                                >
                                    <Ionicons
                                        name={isPlaying ? 'pause' : 'play'}
                                        size={38}
                                        color="#FFF"
                                        style={isPlaying ? {} : { marginLeft: 4 }}
                                    />
                                </TouchableOpacity>

                                <TouchableOpacity onPress={onNext} style={styles.secondaryControl}>
                                    <Ionicons name="play-skip-forward" size={32} color="#FFF" />
                                </TouchableOpacity>
                            </View>

                            {/* Bottom Actions */}
                            <View style={styles.bottomControls}>
                                <TouchableOpacity style={styles.actionButton}>
                                    <Ionicons name="shuffle" size={24} color="rgba(255,255,255,0.7)" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.actionButton}>
                                    <Ionicons name="heart-outline" size={26} color="rgba(255,255,255,0.7)" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.actionButton}>
                                    <Ionicons name="share-social-outline" size={24} color="rgba(255,255,255,0.7)" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </LinearGradient>
                </BlurView>
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    backgroundImage: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    gradientOverlay: {
        flex: 1,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingHorizontal: 24,
        paddingBottom: 40,
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 20,
    },
    artworkWrapper: {
        width: width * 0.8,
        height: width * 0.8,
        borderRadius: 24,
        marginBottom: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.5,
        shadowRadius: 25,
        elevation: 15, // High elevation for Android
        backgroundColor: '#000', // avoid transparency issues with shadow
    },
    artwork: {
        width: '100%',
        height: '100%',
        borderRadius: 24,
    },
    playingIndicator: {
        position: 'absolute',
        top: 20,
        right: 20,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)'
    },
    trackInfo: {
        alignItems: 'center',
        marginBottom: 20,
        width: '100%',
    },
    trackTitle: {
        color: '#FFF',
        fontSize: 26,
        fontWeight: '700',
        marginBottom: 8,
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    trackArtist: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 18,
        textAlign: 'center',
        fontWeight: '500',
    },
    motionTag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        gap: 8,
        marginBottom: 30,
    },
    motionText: {
        fontSize: 14,
        fontWeight: '600',
    },
    progressContainer: {
        width: '100%',
        marginBottom: 30,
    },
    slider: {
        width: '100%',
        height: 40,
    },
    timeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 4,
        marginTop: -5,
    },
    timeText: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 12,
        fontWeight: '500',
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
        marginBottom: 40,
        width: '100%',
    },
    playButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    secondaryControl: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 25,
    },
    bottomControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
        alignSelf: 'center',
    },
    actionButton: {
        padding: 10,
    },
    iconButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 20,
    }
});

export default EnhancedMusicPlayer;
