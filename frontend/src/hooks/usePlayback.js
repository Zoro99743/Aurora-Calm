import { useState, useEffect, useRef } from 'react';
import { Audio } from 'expo-av';

/**
 * Custom hook for timed audio playback
 * @param {string} audioUrl - URL of the audio file
 * @param {number} durationMinutes - Duration to play in minutes
 * @param {function} onComplete - Callback when playback completes
 */
export const usePlayback = (audioUrl, durationMinutes, onComplete) => {
    const soundRef = useRef(null);
    const timerRef = useRef(null);

    const [isPlaying, setIsPlaying] = useState(false);
    const [position, setPosition] = useState(0); // in milliseconds
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const targetDuration = durationMinutes * 60 * 1000; // Convert to milliseconds

    // Load audio on mount
    useEffect(() => {
        let mounted = true;

        const loadAudio = async () => {
            try {
                console.log('🎵 Starting audio load...');
                console.log('Audio URL:', audioUrl);
                console.log('Duration (minutes):', durationMinutes);

                // Set audio mode for playback FIRST
                console.log('Setting audio mode...');
                await Audio.setAudioModeAsync({
                    playsInSilentModeIOS: true,
                    staysActiveInBackground: false, // Changed to false for better compatibility
                    shouldDuckAndroid: true,
                    playThroughEarpieceAndroid: false,
                });
                console.log('✓ Audio mode set');

                // Create and load the sound
                console.log('Creating audio sound object...');
                const { sound } = await Audio.Sound.createAsync(
                    { uri: audioUrl },
                    {
                        shouldPlay: false,
                        isLooping: true,
                        volume: 1.0,
                    },
                    onPlaybackStatusUpdate
                );
                console.log('✓ Audio loaded successfully');

                if (mounted) {
                    soundRef.current = sound;
                    setIsLoading(false);
                    console.log('✓ Audio ready to play');
                }
            } catch (err) {
                console.error('❌ Error loading audio:', err);
                console.error('Error details:', {
                    message: err.message,
                    name: err.name,
                    stack: err.stack
                });
                if (mounted) {
                    setError(err.message || 'Failed to load audio');
                    setIsLoading(false);
                }
            }
        };

        loadAudio();

        return () => {
            mounted = false;
            console.log('🧹 Cleaning up audio...');
            if (soundRef.current) {
                soundRef.current.unloadAsync().catch(e => console.log('Cleanup error:', e));
            }
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, [audioUrl]);

    const onPlaybackStatusUpdate = (status) => {
        if (!status.isLoaded) return;
        setIsPlaying(status.isPlaying);
    };

    // Start playback
    const play = async () => {
        console.log('▶️ Play requested');
        console.log('Sound ref exists:', !!soundRef.current);
        console.log('Is already playing:', isPlaying);

        if (!soundRef.current) {
            console.error('❌ Cannot play: sound not loaded');
            return;
        }

        if (isPlaying) {
            console.log('⚠️ Already playing, ignoring');
            return;
        }

        try {
            console.log('Starting playback...');
            await soundRef.current.playAsync();
            setIsPlaying(true);
            console.log('✓ Playback started');

            // Start position timer
            timerRef.current = setInterval(() => {
                setPosition((prev) => {
                    const newPosition = prev + 100; // Update every 100ms

                    // Check if we've reached target duration
                    if (newPosition >= targetDuration) {
                        console.log('⏱️ Target duration reached, stopping');
                        pause();
                        if (onComplete) {
                            onComplete();
                        }
                        return targetDuration;
                    }

                    return newPosition;
                });
            }, 100);
            console.log('✓ Timer started');
        } catch (err) {
            console.error('❌ Error playing audio:', err);
            console.error('Error details:', err.message);
            setError(err.message);
        }
    };

    // Pause playback
    const pause = async () => {
        if (!soundRef.current || !isPlaying) return;

        try {
            await soundRef.current.pauseAsync();
            setIsPlaying(false);

            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        } catch (err) {
            console.error('Error pausing audio:', err);
            setError(err.message);
        }
    };

    // Toggle play/pause
    const togglePlayPause = async () => {
        if (isPlaying) {
            await pause();
        } else {
            await play();
        }
    };

    // Reset playback
    const reset = async () => {
        if (!soundRef.current) return;

        try {
            await soundRef.current.stopAsync();
            await soundRef.current.setPositionAsync(0);
            setPosition(0);
            setIsPlaying(false);

            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        } catch (err) {
            console.error('Error resetting audio:', err);
            setError(err.message);
        }
    };

    // Format time for display (mm:ss)
    const formatTime = (milliseconds) => {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    // Get remaining time
    const remainingTime = targetDuration - position;

    return {
        isPlaying,
        isLoading,
        error,
        position,
        targetDuration,
        remainingTime,
        progress: position / targetDuration, // 0 to 1
        play,
        pause,
        togglePlayPause,
        reset,
        formatTime,
    };
};
