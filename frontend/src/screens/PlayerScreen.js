import React, { useContext, useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { Audio } from 'expo-av';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import { ThemeContext } from '../contexts/ThemeContext';

const PlayerScreen = ({ route, navigation }) => {
  const { theme } = useContext(ThemeContext);
  const { session } = route.params;
  const soundRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const load = async () => {
      const { sound } = await Audio.Sound.createAsync(
        { uri: session.audioUrl },
        { shouldPlay: false },
        onPlaybackStatusUpdate
      );
      soundRef.current = sound;
    };
    load();
    return () => {
      if (soundRef.current) soundRef.current.unloadAsync();
    };
  }, [session.audioUrl]);

  const onPlaybackStatusUpdate = (status) => {
    if (!status.isLoaded) return;
    setDuration(status.durationMillis || 0);
    setPosition(status.positionMillis || 0);
    setIsPlaying(status.isPlaying);
  };

  const togglePlay = async () => {
    if (!soundRef.current) return;
    if (isPlaying) {
      await soundRef.current.pauseAsync();
    } else {
      await soundRef.current.playAsync();
    }
  };

  const onSeek = async (value) => {
    if (!soundRef.current) return;
    await soundRef.current.setPositionAsync(value);
  };

  const format = (ms) => {
    const total = Math.floor(ms / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <GradientBackground colors={theme.background}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={{ color: theme.muted }}>Back</Text>
      </TouchableOpacity>
      <Text style={[styles.title, { color: theme.text }]}>{session.title}</Text>
      <Text style={{ color: theme.muted, marginBottom: 16 }}>{session.description}</Text>
      <GlassCard>
        <Text style={{ color: theme.text, marginBottom: 6 }}>Timer</Text>
        <Slider
          minimumValue={0}
          maximumValue={duration}
          value={position}
          onSlidingComplete={onSeek}
          minimumTrackTintColor={theme.secondary}
          maximumTrackTintColor={theme.border}
          thumbTintColor={theme.secondary}
        />
        <View style={styles.row}>
          <Text style={{ color: theme.muted }}>{format(position)}</Text>
          <Text style={{ color: theme.muted }}>{format(duration)}</Text>
        </View>
        <TouchableOpacity
          style={[styles.playButton, { backgroundColor: theme.secondary }]}
          onPress={togglePlay}
        >
          <Text style={[styles.playText, { color: theme.name === 'light' ? '#0f172a' : '#0b132b' }]}>
            {isPlaying ? 'Pause' : 'Play'}
          </Text>
        </TouchableOpacity>
      </GlassCard>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700', marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  playButton: { marginTop: 16, padding: 14, borderRadius: 14, alignItems: 'center' },
  playText: { fontSize: 16, fontWeight: '700' }
});

export default PlayerScreen;

