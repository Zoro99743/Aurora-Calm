# 🔧 Audio Playback Troubleshooting Guide

## Problem: Audio Not Playing

If your audio isn't playing in the SessionPlayerScreen, follow these steps to diagnose and fix the issue.

---

## Quick Diagnosis

### Step 1: Use the Audio Test Screen

I've added an **Audio Test Screen** to help you debug:

1. **Navigate to Sessions Screen**
2. **Tap the 🎵 icon** in the top right
3. **Run the audio tests**
4. **Check the console logs**

This will test:
- Audio permissions
- Different audio URLs
- Audio playback functionality

---

## Common Issues & Solutions

### Issue 1: Audio URLs Not Working

**Symptoms:**
- Error message: "Error loading audio"
- Console shows network errors
- Audio never loads

**Solutions:**

#### A. Check Your Session Data
Make sure your sessions have valid `audioUrl` fields:

```javascript
// In backend/src/routes/sessions.js
const defaultSessions = [
  {
    title: 'Morning Grounding',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/03/15/audio_8172b9b31f.mp3', // ✓ Valid
    durationMinutes: 10,
  }
];
```

#### B. Test the URLs Manually
Open the audio URL in your browser to verify it works:
- Should download or play the audio file
- Should be HTTPS (not HTTP)
- Should be a direct link to an MP3 file

#### C. Use Working Test URLs
Try these known-working URLs:

```javascript
// Good test URLs:
'https://cdn.pixabay.com/audio/2022/03/15/audio_8172b9b31f.mp3'
'https://cdn.pixabay.com/audio/2021/08/04/audio_7f5137c4a9.mp3'
'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
```

---

### Issue 2: Permissions Not Granted

**Symptoms:**
- Audio loads but doesn't play
- No sound output
- Permission errors in console

**Solutions:**

#### A. Check Expo Configuration
Add to `app.json`:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-av",
        {
          "microphonePermission": "Allow $(PRODUCT_NAME) to access your microphone."
        }
      ]
    ]
  }
}
```

#### B. Request Permissions Manually
In your code:

```javascript
import { Audio } from 'expo-av';

// Request permissions
const { status } = await Audio.requestPermissionsAsync();
if (status !== 'granted') {
  Alert.alert('Permission needed', 'Please grant audio permissions');
}
```

---

### Issue 3: Audio Mode Not Set

**Symptoms:**
- Audio loads but doesn't play
- Silent playback
- Works on simulator but not device

**Solution:**

The audio mode must be set before loading audio. I've already fixed this in `usePlayback.js`:

```javascript
await Audio.setAudioModeAsync({
  playsInSilentModeIOS: true,
  staysActiveInBackground: false,
  shouldDuckAndroid: true,
  playThroughEarpieceAndroid: false,
});
```

---

### Issue 4: Network/CORS Issues

**Symptoms:**
- Works in browser but not in app
- CORS errors
- Network timeout

**Solutions:**

#### A. Use HTTPS URLs Only
```javascript
// ❌ Bad
audioUrl: 'http://example.com/audio.mp3'

// ✓ Good
audioUrl: 'https://example.com/audio.mp3'
```

#### B. Use CDN URLs
Free audio CDNs that work well:
- Pixabay: `https://cdn.pixabay.com/audio/...`
- SoundHelix: `https://www.soundhelix.com/examples/mp3/...`
- Your own server with CORS enabled

---

### Issue 5: Expo Go vs Standalone Build

**Symptoms:**
- Works in Expo Go but not in standalone build
- Works on one platform but not another

**Solutions:**

#### A. Test in Expo Go First
```bash
expo start
# Scan QR code with Expo Go app
```

#### B. For Standalone Builds
Add to `app.json`:

```json
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSMicrophoneUsageDescription": "This app uses audio playback"
      }
    },
    "android": {
      "permissions": ["INTERNET", "READ_EXTERNAL_STORAGE"]
    }
  }
}
```

---

## Debugging Steps

### 1. Check Console Logs

With the updated `usePlayback.js`, you'll see detailed logs:

```
🎵 Starting audio load...
Audio URL: https://...
Duration (minutes): 10
Setting audio mode...
✓ Audio mode set
Creating audio sound object...
✓ Audio loaded successfully
✓ Audio ready to play
```

If you see errors, they'll show exactly where the problem is.

### 2. Test with Audio Test Screen

1. Go to Sessions screen
2. Tap 🎵 icon
3. Test each URL
4. Check results

### 3. Verify Session Data

Check what data is being passed to the player:

```javascript
// In SessionPlayerScreen.js, add:
console.log('Session data:', session);
console.log('Audio URL:', session.audioUrl);
console.log('Duration:', session.durationMinutes);
```

### 4. Test Simple Audio First

Create a minimal test:

```javascript
import { Audio } from 'expo-av';

const testAudio = async () => {
  try {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
    });
    
    const { sound } = await Audio.Sound.createAsync(
      { uri: 'https://cdn.pixabay.com/audio/2022/03/15/audio_8172b9b31f.mp3' }
    );
    
    await sound.playAsync();
    console.log('✓ Audio playing!');
  } catch (error) {
    console.error('❌ Error:', error);
  }
};
```

---

## Platform-Specific Issues

### iOS

**Issue:** Audio doesn't play when phone is on silent mode

**Solution:** Already handled in `usePlayback.js`:
```javascript
playsInSilentModeIOS: true
```

**Issue:** Background audio stops

**Solution:** Set to false for better compatibility:
```javascript
staysActiveInBackground: false
```

### Android

**Issue:** Audio plays through earpiece

**Solution:** Already handled:
```javascript
playThroughEarpieceAndroid: false
```

**Issue:** Audio ducks other apps

**Solution:** Already handled:
```javascript
shouldDuckAndroid: true
```

---

## Quick Fixes

### Fix 1: Restart Metro Bundler
```bash
# Stop the server (Ctrl+C)
# Clear cache and restart
expo start -c
```

### Fix 2: Reinstall Dependencies
```bash
cd frontend
rm -rf node_modules
npm install
```

### Fix 3: Clear Expo Cache
```bash
expo start -c
```

### Fix 4: Check Device Volume
- Make sure device volume is up
- Check if silent mode is off
- Test with headphones

---

## Verification Checklist

- [ ] Audio URLs are HTTPS
- [ ] Audio URLs work in browser
- [ ] Session objects have `audioUrl` field
- [ ] Session objects have `durationMinutes` field
- [ ] Console shows "Audio loaded successfully"
- [ ] Console shows "Playback started" when Play is pressed
- [ ] No error messages in console
- [ ] Device volume is up
- [ ] Tested in Audio Test Screen
- [ ] Tested with known-working URL

---

## Still Not Working?

### Check These:

1. **Backend Running?**
   ```bash
   cd backend
   npm start
   # Should show: Server running on port 8000
   ```

2. **Frontend Connected?**
   - Check `frontend/src/services/api.js`
   - Make sure BASE_URL is correct
   - Try accessing http://YOUR_IP:8000/api/sessions in browser

3. **Session Data Valid?**
   ```bash
   # In browser or Postman:
   GET http://YOUR_IP:8000/api/sessions
   # Should return sessions with audioUrl fields
   ```

4. **Network Issues?**
   - Phone and computer on same WiFi
   - Firewall not blocking
   - Can access internet from phone

---

## Error Messages & Solutions

| Error Message | Solution |
|---------------|----------|
| "Error loading audio" | Check audio URL is valid HTTPS |
| "Cannot play: sound not loaded" | Audio didn't load, check URL |
| "Network request failed" | Check internet connection |
| "Permission denied" | Grant audio permissions |
| "Invalid URL" | Use HTTPS URL to MP3 file |
| "Timeout" | Check network speed, try smaller file |

---

## Testing Workflow

1. **Test Audio Test Screen** (🎵 button)
   - If this works → Problem is with session data
   - If this fails → Problem is with audio setup

2. **Check Console Logs**
   - Look for the emoji indicators (🎵, ✓, ❌)
   - Find where the process stops

3. **Test with Known URL**
   - Use: `https://cdn.pixabay.com/audio/2022/03/15/audio_8172b9b31f.mp3`
   - If this works → Your URLs are the problem
   - If this fails → Audio setup issue

4. **Simplify**
   - Remove all custom code
   - Test basic expo-av example
   - Add features back one by one

---

## Getting Help

If you're still stuck, provide:

1. **Console logs** (full output)
2. **Session data** (what you're passing to player)
3. **Audio URL** (what URL you're trying to play)
4. **Platform** (iOS/Android, Expo Go/Standalone)
5. **Error message** (exact text)

---

## Working Example

Here's a minimal working example:

```javascript
import React, { useEffect, useState } from 'react';
import { View, Button, Text } from 'react-native';
import { Audio } from 'expo-av';

export default function SimpleAudioTest() {
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return sound ? () => sound.unloadAsync() : undefined;
  }, [sound]);

  const playSound = async () => {
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
      });

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: 'https://cdn.pixabay.com/audio/2022/03/15/audio_8172b9b31f.mp3' }
      );

      setSound(newSound);
      await newSound.playAsync();
      setIsPlaying(true);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Button title="Play Test Audio" onPress={playSound} />
      <Text>{isPlaying ? 'Playing...' : 'Not playing'}</Text>
    </View>
  );
}
```

If this works, the problem is in your implementation. If this doesn't work, there's an environment issue.

---

**Good luck! The audio should work now with the fixes I've made. Use the Audio Test Screen (🎵) to verify!**
