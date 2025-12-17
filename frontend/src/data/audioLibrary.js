/**
 * Meditation Audio Library
 * 
 * This file contains all meditation songs/audio for the app.
 * You can use either local files or online URLs.
 */

// ===== ONLINE AUDIO (Streaming) =====
export const onlineMeditationSongs = [
  {
    id: 'online-1',
    title: 'Peaceful Meditation',
    description: 'Calm instrumental music for deep meditation',
    durationMinutes: 10,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    category: 'Guided',
    thumbnail: '🧘',
    isOnline: true,
  },
  {
    id: 'online-2',
    title: 'Nature Sounds',
    description: 'Relaxing nature ambience',
    durationMinutes: 15,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    category: 'Nature',
    thumbnail: '🌿',
    isOnline: true,
  },
  {
    id: 'online-3',
    title: 'Ocean Waves',
    description: 'Soothing ocean sounds for relaxation',
    durationMinutes: 20,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    category: 'Nature',
    thumbnail: '🌊',
    isOnline: true,
  },
];

// ===== LOCAL AUDIO (Offline) =====
// Your local audio file
const localAudio = {
  meditationMusic: require('../../assets/audio/meditation-meditation-music-443316.mp3'),
};

export const localMeditationSongs = [
  {
    id: 'local-1',
    title: 'Meditation Music',
    description: 'Peaceful meditation music for deep relaxation',
    durationMinutes: 10,
    audioSource: localAudio.meditationMusic,
    category: 'Guided',
    thumbnail: '🧘',
    isOnline: false,
  },
];

// ===== COMBINED LIBRARY =====
export const meditationSongs = [
  ...onlineMeditationSongs,
  ...localMeditationSongs, // Now includes your local file!
];

// ===== CATEGORIES =====
export const categories = [
  { id: 'all', name: 'All', icon: '🎵' },
  { id: 'guided', name: 'Guided', icon: '🧘' },
  { id: 'nature', name: 'Nature', icon: '🌿' },
  { id: 'sleep', name: 'Sleep', icon: '😴' },
  { id: 'focus', name: 'Focus', icon: '🎯' },
];

// ===== HELPER FUNCTIONS =====
export const getSongsByCategory = (category) => {
  if (category === 'all') return meditationSongs;
  return meditationSongs.filter(
    (song) => song.category.toLowerCase() === category.toLowerCase()
  );
};

export const getSongById = (id) => {
  return meditationSongs.find((song) => song.id === id);
};

export const getTotalDuration = () => {
  return meditationSongs.reduce((total, song) => total + song.durationMinutes, 0);
};

export default meditationSongs;
