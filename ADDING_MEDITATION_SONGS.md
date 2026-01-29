# 🎵 Adding Meditation Songs to Your App

## 📁 Option 1: Local Audio Files (Recommended for Offline Use)

### Step 1: Create Audio Directory
```bash
cd frontend
mkdir -p assets/audio
```

### Step 2: Add Your Audio Files
Place your meditation audio files (.mp3, .m4a, .wav) in `frontend/assets/audio/`:

```
frontend/
  assets/
    audio/
      meditation-1.mp3
      meditation-2.mp3
      nature-sounds.mp3
      ocean-waves.mp3
      rain-sounds.mp3
      etc...
```

### Step 3: Create Audio Configuration File

Create `frontend/src/data/audioLibrary.js`:

```javascript
// Local audio files
const localAudio = {
  meditation1: require('../../assets/audio/meditation-1.mp3'),
  meditation2: require('../../assets/audio/meditation-2.mp3'),
  natureSounds: require('../../assets/audio/nature-sounds.mp3'),
  oceanWaves: require('../../assets/audio/ocean-waves.mp3'),
  rainSounds: require('../../assets/audio/rain-sounds.mp3'),
};

export const meditationSongs = [
  {
    id: '1',
    title: 'Deep Meditation',
    description: 'Calm your mind with soothing sounds',
    durationMinutes: 10,
    audioSource: localAudio.meditation1,
    category: 'Guided',
    thumbnail: '🧘',
  },
  {
    id: '2',
    title: 'Ocean Waves',
    description: 'Peaceful ocean sounds for relaxation',
    durationMinutes: 15,
    audioSource: localAudio.oceanWaves,
    category: 'Nature',
    thumbnail: '🌊',
  },
  {
    id: '3',
    title: 'Rain Meditation',
    description: 'Gentle rain sounds to help you focus',
    durationMinutes: 20,
    audioSource: localAudio.rainSounds,
    category: 'Nature',
    thumbnail: '🌧️',
  },
  {
    id: '4',
    title: 'Nature Sounds',
    description: 'Forest ambience and bird songs',
    durationMinutes: 12,
    audioSource: localAudio.natureSounds,
    category: 'Nature',
    thumbnail: '🌿',
  },
  {
    id: '5',
    title: 'Mindfulness Practice',
    description: 'Guided mindfulness meditation',
    durationMinutes: 8,
    audioSource: localAudio.meditation2,
    category: 'Guided',
    thumbnail: '✨',
  },
];

export default meditationSongs;
```

---

## 🌐 Option 2: Online Audio URLs (Streaming)

### Create `frontend/src/data/onlineAudioLibrary.js`:

```javascript
export const onlineMeditationSongs = [
  {
    id: '1',
    title: 'Deep Meditation',
    description: 'Calm your mind with soothing sounds',
    durationMinutes: 10,
    audioUrl: 'https://your-server.com/audio/meditation-1.mp3',
    category: 'Guided',
    thumbnail: '🧘',
  },
  {
    id: '2',
    title: 'Ocean Waves',
    description: 'Peaceful ocean sounds',
    durationMinutes: 15,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    category: 'Nature',
    thumbnail: '🌊',
  },
  // Add more songs...
];
```

---

## 🎨 Update SessionsScreen to Show Songs

### Modify `frontend/src/screens/SessionsScreen.js`:

```javascript
import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';
import { ThemeContext } from '../contexts/ThemeContext';
import meditationSongs from '../data/audioLibrary'; // Import your songs

const SessionsScreen = ({ navigation }) => {
  const { theme } = useContext(ThemeContext);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Guided', 'Nature', 'Sleep', 'Focus'];

  const filteredSongs = selectedCategory === 'All'
    ? meditationSongs
    : meditationSongs.filter(song => song.category === selectedCategory);

  const renderSong = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('Player', { session: item })}
      activeOpacity={0.8}
    >
      <GlassCard style={styles.songCard} animated={false}>
        <View style={styles.songContent}>
          <Text style={styles.thumbnail}>{item.thumbnail}</Text>
          <View style={styles.songInfo}>
            <Text style={[styles.songTitle, { color: theme.text }]}>
              {item.title}
            </Text>
            <Text style={[styles.songDescription, { color: theme.textSecondary }]}>
              {item.description}
            </Text>
            <View style={styles.songMeta}>
              <Text style={[styles.duration, { color: theme.muted }]}>
                ⏱️ {item.durationMinutes} min
              </Text>
              <Text style={[styles.category, { color: theme.accent }]}>
                {item.category}
              </Text>
            </View>
          </View>
        </View>
      </GlassCard>
    </TouchableOpacity>
  );

  return (
    <GradientBackground colors={theme.background}>
      <AnimatedThemeWrapper>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.text }]}>
              🎵 Meditation Library
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              Choose your meditation session
            </Text>
          </View>

          {/* Category Filter */}
          <View style={styles.categoriesContainer}>
            <FlatList
              horizontal
              data={categories}
              keyExtractor={(item) => item}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => setSelectedCategory(item)}
                  style={[
                    styles.categoryButton,
                    {
                      backgroundColor: selectedCategory === item
                        ? theme.primary
                        : theme.glassDark,
                      borderColor: theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      {
                        color: selectedCategory === item
                          ? '#fff'
                          : theme.textSecondary,
                      },
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>

          {/* Songs List */}
          <FlatList
            data={filteredSongs}
            keyExtractor={(item) => item.id}
            renderItem={renderSong}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </AnimatedThemeWrapper>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 20,
  },
  songCard: {
    marginBottom: 16,
  },
  songContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    fontSize: 48,
    marginRight: 16,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  songDescription: {
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  songMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  duration: {
    fontSize: 12,
    fontWeight: '600',
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
  },
});

export default SessionsScreen;
```

---

## 🎧 Update SessionPlayerScreen to Handle Local Audio

### Modify the usePlayback hook call:

```javascript
const { session } = route.params;

// Use local audio source if available, otherwise use URL
const audioSource = session.audioSource || session.audioUrl;

const {
  isPlaying,
  isLoading,
  error,
  position,
  targetDuration,
  remainingTime,
  progress,
  togglePlayPause,
  formatTime,
} = usePlayback(
  audioSource,
  session.durationMinutes,
  handleComplete
);
```

---

## 📥 Where to Get Free Meditation Audio

### 1. **Free Music Archive**
- URL: https://freemusicarchive.org/
- Search for: "meditation", "ambient", "nature sounds"

### 2. **Pixabay Audio**
- URL: https://pixabay.com/music/
- Free meditation music and nature sounds

### 3. **YouTube Audio Library**
- URL: https://studio.youtube.com/
- Filter by "Ambient" or "Meditation"

### 4. **Freesound.org**
- URL: https://freesound.org/
- Search for: "rain", "ocean", "forest", "meditation"

### 5. **Incompetech**
- URL: https://incompetech.com/
- Royalty-free meditation music

---

## 🎵 Recommended Audio Format

- **Format**: MP3 (best compatibility)
- **Bitrate**: 128-192 kbps (good quality, smaller size)
- **Sample Rate**: 44.1 kHz
- **File Size**: Keep under 10MB per file for faster loading

---

## 🔄 Converting Audio Files

If you have audio in other formats, convert to MP3:

### Using Online Tools:
- https://online-audio-converter.com/
- https://cloudconvert.com/

### Using FFmpeg (Command Line):
```bash
ffmpeg -i input.wav -b:a 192k output.mp3
```

---

## 📱 Testing Your Audio

1. Add audio files to `assets/audio/`
2. Update `audioLibrary.js` with your files
3. Run the app:
```bash
cd frontend
npx expo start
```
4. Navigate to Sessions screen
5. Tap on a song to play it

---

## 🚀 Quick Start Example

### 1. Download a free meditation audio:
```bash
# Example: Download from Pixabay or Freesound
# Save as meditation-1.mp3
```

### 2. Place in assets:
```bash
mv meditation-1.mp3 frontend/assets/audio/
```

### 3. Add to library:
```javascript
// In audioLibrary.js
const localAudio = {
  meditation1: require('../../assets/audio/meditation-1.mp3'),
};

export const meditationSongs = [
  {
    id: '1',
    title: 'Peaceful Meditation',
    description: 'Relax and unwind',
    durationMinutes: 10,
    audioSource: localAudio.meditation1,
    category: 'Guided',
    thumbnail: '🧘',
  },
];
```

### 4. Test it!
```bash
npx expo start
```

---

## ✅ Checklist

- [ ] Create `assets/audio/` directory
- [ ] Download meditation audio files
- [ ] Convert to MP3 if needed
- [ ] Create `audioLibrary.js`
- [ ] Update SessionsScreen
- [ ] Test audio playback
- [ ] Add more songs!

---

**Your meditation app is ready for audio!** 🎵✨

Need help finding specific meditation audio or have questions? Let me know!
