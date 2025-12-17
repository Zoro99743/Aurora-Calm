# How to Add Your Own Audio Files

## Option 1: Host on Your Backend Server

### Step 1: Create Audio Directory

Create a folder in your backend:

```
backend/
├── public/
│   └── audio/
│       ├── morning-meditation.mp3
│       ├── evening-relaxation.mp3
│       └── deep-sleep.mp3
```

### Step 2: Update Backend Server

Add this to your `backend/src/server.js` or main app file:

```javascript
const express = require('express');
const path = require('path');
const app = express();

// Serve static audio files
app.use('/audio', express.static(path.join(__dirname, '../public/audio')));

// Your existing routes...
```

### Step 3: Update Session URLs

In `backend/src/routes/sessions.js`:

```javascript
const defaultSessions = [
  {
    title: 'Morning Grounding',
    description: 'Wake gently with breath awareness',
    durationMinutes: 10,
    audioUrl: 'http://YOUR_IP_ADDRESS:8000/audio/morning-meditation.mp3',
    theme: 'nature'
  },
  {
    title: 'Evening Relaxation',
    description: 'Unwind after a long day',
    durationMinutes: 15,
    audioUrl: 'http://YOUR_IP_ADDRESS:8000/audio/evening-relaxation.mp3',
    theme: 'calm'
  }
];
```

**Replace `YOUR_IP_ADDRESS` with your computer's IP address!**

To find your IP:
- **Windows**: Run `ipconfig` in Command Prompt, look for IPv4 Address
- **Mac/Linux**: Run `ifconfig` in Terminal, look for inet address

### Step 4: Place Your Audio Files

1. Download or create your meditation audio files (MP3 format)
2. Place them in `backend/public/audio/`
3. Make sure filenames match what you put in `audioUrl`

### Step 5: Restart Backend

```bash
cd backend
npm start
```

### Step 6: Test

Your audio files are now accessible at:
- `http://YOUR_IP:8000/audio/morning-meditation.mp3`
- `http://YOUR_IP:8000/audio/evening-relaxation.mp3`

Test by opening these URLs in your browser - they should download/play!

---

## Option 2: Use Free Online Audio

### Free Meditation Audio Sources:

1. **Pixabay** (Current setup)
   - Website: https://pixabay.com/music/
   - Search for "meditation", "ambient", "nature sounds"
   - Click download, copy the direct link
   - Use in your sessions

2. **Freesound.org**
   - Website: https://freesound.org/
   - Search for meditation sounds
   - Download or get direct link
   - Free with attribution

3. **YouTube Audio Library**
   - Download royalty-free music
   - Upload to your server or use a CDN

### How to Get Direct Links:

1. Find audio on Pixabay
2. Click "Free Download"
3. Right-click the download button
4. Select "Copy Link Address"
5. Use that URL in your session

---

## Option 3: Bundle in React Native App

### Step 1: Create Assets Folder

```
frontend/
├── assets/
│   └── audio/
│       ├── morning.mp3
│       ├── evening.mp3
│       └── sleep.mp3
```

### Step 2: Create Audio Mapping

Create `frontend/src/utils/audioFiles.js`:

```javascript
const audioFiles = {
  morning: require('../../assets/audio/morning.mp3'),
  evening: require('../../assets/audio/evening.mp3'),
  sleep: require('../../assets/audio/sleep.mp3'),
};

export const getAudioSource = (audioKey) => {
  // If it's a URL, return as-is
  if (typeof audioKey === 'string' && audioKey.startsWith('http')) {
    return audioKey;
  }
  
  // If it's a local key, return the required file
  return audioFiles[audioKey] || audioKey;
};

export default audioFiles;
```

### Step 3: Update Sessions

In your backend, use keys instead of URLs:

```javascript
const defaultSessions = [
  {
    title: 'Morning Grounding',
    audioUrl: 'morning', // This will map to local file
    durationMinutes: 10,
  }
];
```

### Step 4: Update SessionPlayerScreen

```javascript
import { getAudioSource } from '../utils/audioFiles';

const SessionPlayerScreen = ({ route, navigation }) => {
  const { session } = route.params;
  
  // Convert audio key to actual source
  const audioSource = getAudioSource(session.audioUrl);
  
  const { isPlaying, ... } = usePlayback(
    audioSource,
    session.durationMinutes,
    handleComplete
  );
  
  // ... rest of code
};
```

### Step 5: Update usePlayback Hook

Modify the audio loading to handle both:

```javascript
const loadAudio = async () => {
  try {
    // Determine if it's a URL or local file
    const audioConfig = typeof audioUrl === 'string' && audioUrl.startsWith('http')
      ? { uri: audioUrl }
      : audioUrl; // Already a require() object

    const { sound } = await Audio.Sound.createAsync(
      audioConfig,
      { shouldPlay: false, isLooping: true, volume: 1.0 },
      onPlaybackStatusUpdate
    );
    
    // ... rest of code
  }
};
```

---

## Recommended Audio Formats

- **Format**: MP3 (most compatible)
- **Bitrate**: 128-192 kbps (good quality, reasonable size)
- **Sample Rate**: 44.1 kHz
- **Channels**: Stereo or Mono

---

## File Size Considerations

| Duration | 128 kbps MP3 | 192 kbps MP3 |
|----------|--------------|--------------|
| 5 min    | ~5 MB        | ~7 MB        |
| 10 min   | ~10 MB       | ~14 MB       |
| 15 min   | ~15 MB       | ~21 MB       |
| 20 min   | ~20 MB       | ~28 MB       |

**For bundled apps**: Keep total audio under 50MB to avoid large app downloads

---

## Testing Your Audio

1. **Test URL in browser**: Open the URL, it should play/download
2. **Test in Audio Test Screen**: Use the 🎵 button in your app
3. **Test in Session Player**: Play a full session

---

## Quick Setup (Recommended)

**For now, stick with the current setup (online URLs from Pixabay)**. It works and requires no changes!

**When you're ready to use your own audio:**
1. Create `backend/public/audio/` folder
2. Place your MP3 files there
3. Update `backend/src/server.js` to serve static files
4. Update session URLs to point to your files
5. Restart backend

---

## Example: Complete Backend Setup

```javascript
// backend/src/server.js
const express = require('express');
const path = require('path');
const app = express();

// Serve static audio files
app.use('/audio', express.static(path.join(__dirname, '../public/audio')));

// CORS for mobile app
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

// Your routes...
app.use('/api/sessions', require('./routes/sessions'));

app.listen(8000, () => {
  console.log('Server running on port 8000');
  console.log('Audio files available at http://YOUR_IP:8000/audio/');
});
```

---

**Need help setting this up? Let me know which option you want to use!**
