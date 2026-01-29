# 🎵 Using Your Downloaded Audio Files - Complete Guide

## ✅ Setup Complete!

I've configured your backend to serve audio files. Here's what to do:

---

## 📁 Step 1: Copy Your Audio Files

**Copy your downloaded MP3 files to this folder:**

```
C:\Users\SANJAY\Desktop\MEDITATION-APP\backend\public\audio\
```

**Example:**
- `morning-meditation.mp3`
- `evening-relaxation.mp3`
- `deep-sleep.mp3`
- `nature-sounds.mp3`

**Just drag and drop your MP3 files into that folder!**

---

## 🔧 Step 2: Update Your Session URLs

Your IP address is: **10.35.177.22**

Open `backend/src/routes/sessions.js` and update the audio URLs:

```javascript
const defaultSessions = [
  {
    title: 'Morning Grounding',
    description: 'Wake gently with breath awareness and nature ambience.',
    durationMinutes: 10,
    audioUrl: 'http://10.35.177.22:8000/audio/morning-meditation.mp3',
    theme: 'nature'
  },
  {
    title: 'Evening Relaxation',
    description: 'Unwind after a long day',
    durationMinutes: 15,
    audioUrl: 'http://10.35.177.22:8000/audio/evening-relaxation.mp3',
    theme: 'calm'
  },
  {
    title: 'Deep Sleep',
    description: 'Prepare for restful sleep',
    durationMinutes: 20,
    audioUrl: 'http://10.35.177.22:8000/audio/deep-sleep.mp3',
    theme: 'sleep'
  }
];
```

**Replace the filenames with your actual MP3 filenames!**

---

## 🚀 Step 3: Restart Your Backend

```bash
cd backend
npm start
```

You should see:
```
📁 Audio files directory: C:\Users\SANJAY\Desktop\MEDITATION-APP\backend\public\audio
Server running on port 8000
```

---

## ✅ Step 4: Test Your Audio

### Test in Browser:

Open these URLs in your browser (replace with your actual filenames):

```
http://10.35.177.22:8000/audio/morning-meditation.mp3
http://10.35.177.22:8000/audio/evening-relaxation.mp3
```

**If it downloads or plays, it's working!** ✅

### Test in App:

1. Run your app
2. Navigate to Sessions screen
3. Tap 🎵 (Audio Test button)
4. Or select a session and press Play

---

## 📝 Quick Reference

### Your Audio Folder:
```
C:\Users\SANJAY\Desktop\MEDITATION-APP\backend\public\audio\
```

### Your IP Address:
```
10.35.177.22
```

### Audio URL Format:
```
http://10.35.177.22:8000/audio/YOUR_FILENAME.mp3
```

### Example:
If you have a file named `calm-ocean.mp3`:
```
http://10.35.177.22:8000/audio/calm-ocean.mp3
```

---

## 🎯 Complete Example

Let's say you have these audio files:
- `morning.mp3`
- `evening.mp3`
- `sleep.mp3`

**1. Copy them to:**
```
backend/public/audio/morning.mp3
backend/public/audio/evening.mp3
backend/public/audio/sleep.mp3
```

**2. Update `backend/src/routes/sessions.js`:**

```javascript
const defaultSessions = [
  {
    title: 'Morning Meditation',
    description: 'Start your day with calm',
    durationMinutes: 10,
    audioUrl: 'http://10.35.177.22:8000/audio/morning.mp3',
    theme: 'nature'
  },
  {
    title: 'Evening Meditation',
    description: 'Unwind after work',
    durationMinutes: 15,
    audioUrl: 'http://10.35.177.22:8000/audio/evening.mp3',
    theme: 'calm'
  },
  {
    title: 'Sleep Meditation',
    description: 'Deep restful sleep',
    durationMinutes: 20,
    audioUrl: 'http://10.35.177.22:8000/audio/sleep.mp3',
    theme: 'sleep'
  }
];
```

**3. Restart backend:**
```bash
cd backend
npm start
```

**4. Test in browser:**
```
http://10.35.177.22:8000/audio/morning.mp3
```

**Done!** 🎉

---

## 🔍 Troubleshooting

### Audio file not found?

**Check:**
1. File is in `backend/public/audio/` folder
2. Filename matches exactly (case-sensitive!)
3. File is MP3 format
4. Backend server is running

### Can't access from phone?

**Check:**
1. Phone and computer on same WiFi network
2. Use IP address `10.35.177.22`, not `localhost`
3. Backend running on port 8000
4. Firewall not blocking port 8000

### Wrong IP address?

If your IP changes, run `ipconfig` again and update the URLs.

---

## 📋 Checklist

- [ ] Created `backend/public/audio/` folder ✅ (Done!)
- [ ] Copied MP3 files to that folder
- [ ] Updated `backend/src/routes/sessions.js` with new URLs
- [ ] Used IP address: `10.35.177.22`
- [ ] Restarted backend server
- [ ] Tested URL in browser
- [ ] Tested in app

---

## 🎨 Audio File Tips

**Best Format:**
- Format: MP3
- Bitrate: 128-192 kbps
- Sample Rate: 44.1 kHz

**Recommended Length:**
- Short: 5-10 minutes
- Medium: 10-15 minutes
- Long: 15-30 minutes

**File Naming:**
- Use lowercase
- Use hyphens instead of spaces
- Example: `morning-meditation.mp3` ✅
- Not: `Morning Meditation.mp3` ❌

---

## 🚀 You're All Set!

**What I did:**
1. ✅ Created `backend/public/audio/` folder
2. ✅ Updated `backend/server.js` to serve audio files
3. ✅ Found your IP address: `10.35.177.22`

**What you need to do:**
1. Copy your MP3 files to `backend/public/audio/`
2. Update session URLs in `backend/src/routes/sessions.js`
3. Restart backend server
4. Test!

**Your audio files will be accessible at:**
```
http://10.35.177.22:8000/audio/YOUR_FILENAME.mp3
```

---

**Need help? Just ask!** 🎵
