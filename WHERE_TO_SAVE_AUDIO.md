# 📁 Where to Save Audio Files - Quick Guide

## 📍 **Save Audio Files Here:**

```
MEDITATION-APP/
  frontend/
    assets/
      audio/          ← PUT YOUR .mp3 FILES HERE!
        meditation-1.mp3
        meditation-2.mp3
        ocean-waves.mp3
        rain-sounds.mp3
        nature-sounds.mp3
        etc...
```

---

## 🎯 **Exact Path:**

```
C:\Users\SANJAY\Desktop\MEDITATION-APP\frontend\assets\audio\
```

---

## ✅ **Step-by-Step:**

### 1. **Navigate to the folder:**
```bash
cd C:\Users\SANJAY\Desktop\MEDITATION-APP\frontend\assets\audio
```

### 2. **Copy your audio files there:**
- Drag and drop your .mp3 files
- OR use command:
```bash
copy "C:\Downloads\meditation.mp3" "C:\Users\SANJAY\Desktop\MEDITATION-APP\frontend\assets\audio\"
```

### 3. **Verify files are there:**
```bash
dir
```

You should see your audio files listed!

---

## 🎵 **Recommended File Names:**

Use simple, lowercase names with hyphens:

✅ **Good:**
- `meditation-1.mp3`
- `ocean-waves.mp3`
- `rain-sounds.mp3`
- `deep-meditation.mp3`
- `morning-meditation.mp3`

❌ **Avoid:**
- `Meditation Track #1.mp3` (spaces, special chars)
- `OCEAN WAVES.MP3` (uppercase)
- `rain sounds (final).mp3` (parentheses)

---

## 📝 **After Adding Files:**

### Update `frontend/src/data/audioLibrary.js`:

1. **Uncomment the local audio section:**

```javascript
// BEFORE (commented):
/*
const localAudio = {
  meditation1: require('../../assets/audio/meditation-1.mp3'),
  ...
};
*/

// AFTER (uncommented):
const localAudio = {
  meditation1: require('../../assets/audio/meditation-1.mp3'),
  meditation2: require('../../assets/audio/meditation-2.mp3'),
  oceanWaves: require('../../assets/audio/ocean-waves.mp3'),
  rainSounds: require('../../assets/audio/rain-sounds.mp3'),
  natureSounds: require('../../assets/audio/nature-sounds.mp3'),
};
```

2. **Add your songs to the array:**

```javascript
export const localMeditationSongs = [
  {
    id: 'local-1',
    title: 'Deep Meditation',
    description: 'Guided meditation for inner peace',
    durationMinutes: 10,
    audioSource: localAudio.meditation1,  // ← Links to your file
    category: 'Guided',
    thumbnail: '🧘',
    isOnline: false,
  },
  // Add more songs...
];
```

3. **Uncomment in the combined library:**

```javascript
export const meditationSongs = [
  ...onlineMeditationSongs,
  ...localMeditationSongs,  // ← Uncomment this line
];
```

---

## 🎧 **Example Setup:**

### If you have these files:
```
assets/audio/
  calm-meditation.mp3
  ocean-sounds.mp3
  forest-birds.mp3
```

### Update audioLibrary.js:
```javascript
const localAudio = {
  calmMeditation: require('../../assets/audio/calm-meditation.mp3'),
  oceanSounds: require('../../assets/audio/ocean-sounds.mp3'),
  forestBirds: require('../../assets/audio/forest-birds.mp3'),
};

export const localMeditationSongs = [
  {
    id: 'local-1',
    title: 'Calm Meditation',
    description: 'Peaceful guided meditation',
    durationMinutes: 10,
    audioSource: localAudio.calmMeditation,
    category: 'Guided',
    thumbnail: '🧘',
    isOnline: false,
  },
  {
    id: 'local-2',
    title: 'Ocean Sounds',
    description: 'Relaxing ocean waves',
    durationMinutes: 15,
    audioSource: localAudio.oceanSounds,
    category: 'Nature',
    thumbnail: '🌊',
    isOnline: false,
  },
  {
    id: 'local-3',
    title: 'Forest Birds',
    description: 'Nature ambience',
    durationMinutes: 12,
    audioSource: localAudio.forestBirds,
    category: 'Nature',
    thumbnail: '🦜',
    isOnline: false,
  },
];
```

---

## 📥 **Where to Get Audio:**

### Free Sources:
1. **Pixabay Music**: https://pixabay.com/music/
   - Search: "meditation", "ambient", "nature"
   
2. **Freesound**: https://freesound.org/
   - Search: "ocean", "rain", "forest", "meditation"
   
3. **YouTube Audio Library**: https://studio.youtube.com/
   - Filter: "Ambient" or "Meditation"

---

## ✅ **Quick Checklist:**

- [ ] Create `assets/audio/` folder (already done ✓)
- [ ] Download meditation audio files
- [ ] Rename to simple names (e.g., `meditation-1.mp3`)
- [ ] Copy to `frontend/assets/audio/`
- [ ] Update `audioLibrary.js`
- [ ] Uncomment local audio section
- [ ] Test in app!

---

## 🚀 **Test Your Audio:**

```bash
cd frontend
npx expo start
```

1. Navigate to Sessions screen
2. You should see your local songs
3. Tap one to play it!

---

## 💡 **Pro Tips:**

### File Format:
- **Best**: MP3 (128-192 kbps)
- **Also works**: M4A, WAV
- **Avoid**: FLAC (too large)

### File Size:
- **Ideal**: 5-10 MB per file
- **Max**: 20 MB per file
- **Tip**: Compress if larger

### Duration:
- **Short**: 5-10 minutes
- **Medium**: 10-20 minutes
- **Long**: 20-30 minutes

---

## 🔧 **Troubleshooting:**

### "File not found" error?
- Check file path exactly matches
- Ensure file is in `assets/audio/`
- Check spelling (case-sensitive on some systems)

### Audio won't play?
- Verify file format (MP3 recommended)
- Check file isn't corrupted
- Try a different audio file

### App won't build?
- Clear cache: `npx expo start --clear`
- Rebuild: `rm -rf node_modules && npm install`

---

## 📍 **Summary:**

**Save your .mp3 files here:**
```
C:\Users\SANJAY\Desktop\MEDITATION-APP\frontend\assets\audio\
```

**Then update:**
```
frontend/src/data/audioLibrary.js
```

**That's it!** 🎉

---

**Your audio files are ready to use!** 🎵✨
