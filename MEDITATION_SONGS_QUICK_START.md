# 🎵 Meditation Songs - Quick Start

## ✅ What's Been Set Up

### 1. **Audio Directory Created**
- ✅ `frontend/assets/audio/` - Ready for your audio files

### 2. **Audio Library Created**
- ✅ `frontend/src/data/audioLibrary.js` - Contains 3 working online songs

### 3. **Ready to Use**
- ✅ App already has audio playback capability
- ✅ SessionPlayerScreen ready to play songs
- ✅ Online streaming songs work immediately

---

## 🎧 Current Songs (Online Streaming)

Your app now has **3 meditation songs** ready to play:

1. **Peaceful Meditation** 🧘 - 10 min (Guided)
2. **Nature Sounds** 🌿 - 15 min (Nature)
3. **Ocean Waves** 🌊 - 20 min (Ocean)

These use online URLs and will work immediately!

---

## 📥 To Add Your Own Songs

### Option 1: Quick Test (Use What's There)
```bash
cd frontend
npx expo start
```
Navigate to Sessions → Pick a song → Play!

### Option 2: Add Local Audio Files

#### Step 1: Download Meditation Audio
Free sources:
- **Pixabay**: https://pixabay.com/music/
- **Freesound**: https://freesound.org/
- **YouTube Audio Library**: https://studio.youtube.com/

#### Step 2: Add to Project
```bash
# Place your .mp3 files in:
frontend/assets/audio/meditation-1.mp3
frontend/assets/audio/ocean-waves.mp3
frontend/assets/audio/rain-sounds.mp3
```

#### Step 3: Update audioLibrary.js
Uncomment the local audio section and add your files:

```javascript
const localAudio = {
  meditation1: require('../../assets/audio/meditation-1.mp3'),
  oceanWaves: require('../../assets/audio/ocean-waves.mp3'),
  rainSounds: require('../../assets/audio/rain-sounds.mp3'),
};
```

#### Step 4: Uncomment local songs array
```javascript
export const meditationSongs = [
  ...onlineMeditationSongs,
  ...localMeditationSongs, // Uncomment this line
];
```

---

## 🎨 Customize Songs

Edit `frontend/src/data/audioLibrary.js`:

```javascript
{
  id: 'my-song-1',
  title: 'My Custom Meditation',
  description: 'Your description here',
  durationMinutes: 15,
  audioUrl: 'https://your-url.com/audio.mp3', // For online
  // OR
  audioSource: localAudio.yourFile, // For local
  category: 'Guided', // Guided, Nature, Sleep, Focus
  thumbnail: '🧘', // Any emoji
}
```

---

## 📱 How It Works

### Current Flow:
1. User opens app → Sessions screen
2. Sees list of meditation songs
3. Taps a song
4. SessionPlayerScreen plays the audio
5. Shows timer, progress bar, breathing animation
6. Tracks completion

### Files Involved:
- `src/data/audioLibrary.js` - Song library
- `src/screens/SessionsScreen.js` - Shows song list
- `src/screens/SessionPlayerScreen.js` - Plays audio
- `src/hooks/usePlayback.js` - Handles audio playback

---

## 🚀 Quick Commands

### Test Current Setup:
```bash
cd frontend
npx expo start
```

### Add Audio Files:
```bash
# Copy your audio files
cp ~/Downloads/meditation.mp3 frontend/assets/audio/
```

### Check Audio Directory:
```bash
ls frontend/assets/audio/
```

---

## 🎯 Recommended Audio Specs

- **Format**: MP3
- **Bitrate**: 128-192 kbps
- **Sample Rate**: 44.1 kHz
- **File Size**: < 10MB per file
- **Length**: 5-30 minutes

---

## 📚 Documentation

- **Full Guide**: `ADDING_MEDITATION_SONGS.md`
- **Audio Library**: `frontend/src/data/audioLibrary.js`
- **Free Audio Sources**: Listed in full guide

---

## ✨ Next Steps

1. **Test the app** with current online songs
2. **Download** meditation audio from free sources
3. **Add files** to `assets/audio/`
4. **Update** `audioLibrary.js`
5. **Test** your custom songs!

---

## 🎵 Your App Now Has:

- ✅ **3 working meditation songs** (online)
- ✅ **Audio playback** system
- ✅ **Progress tracking**
- ✅ **Session completion**
- ✅ **Beautiful UI** with animations
- ✅ **Ready for local files**

**Just add your audio files and you're done!** 🎉

---

Need help finding specific meditation audio? Let me know!
