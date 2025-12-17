# 🧘‍♀️ Meditation App - Session Tracking & Rank System

## Overview

This React Native meditation app now includes comprehensive session tracking, timed audio playback, user progress dashboard, and a rank tier system with shareable badges.

## ✨ New Features

### 1. **Timed Audio Playback**
- Play audio for a specific duration (e.g., 10 minutes)
- Audio automatically stops after the specified duration
- Progress tracking with visual timer
- Pause/Resume controls
- Breathing animation during playback

### 2. **Session Completion Tracking**
- Automatically saves completed sessions locally
- Increments user's session count
- Stores session metadata (title, duration, timestamp)
- API integration ready (placeholder functions included)

### 3. **Dashboard with Rank Tiers**
- **Beginner**: Starting rank for new users
- **Silver**: 10 sessions in last 30 days
- **Gold**: 20 sessions in last 60 days
- **Platinum**: 30 sessions in last 90 days
- Visual progress bars showing advancement to next rank
- Animated rank badges with gradients

### 4. **Badges & Sharing**
- Earn badges for each rank tier achieved
- Share individual session completions
- Share rank achievements on social media
- Uses React Native Share API

### 5. **Rich UI with Animations**
- Breathing circle animation during meditation
- Smooth progress bars
- Fade-in and slide-up animations
- Glassmorphism design
- Gradient backgrounds

---

## 📁 File Structure

```
frontend/src/
├── hooks/
│   └── usePlayback.js          # Custom hook for timed audio playback
├── utils/
│   ├── storage.js              # AsyncStorage utilities for session data
│   └── rankCalculator.js       # Rank tier calculation logic
├── screens/
│   ├── SessionPlayerScreen.js  # Enhanced player with timed playback
│   ├── DashboardScreen.js      # User stats, ranks, and badges
│   └── SessionsScreen.js       # Session selection (updated)
└── App.js                      # Navigation setup (updated)
```

---

## 🚀 Getting Started

### Installation

The required dependencies are already in your `package.json`:

```json
{
  "expo-av": "~14.0.2",
  "@react-native-async-storage/async-storage": "^1.23.1",
  "expo-linear-gradient": "~12.7.2"
}
```

If you need to install them:

```bash
cd frontend
npm install
```

### Running the App

```bash
npm start
# or
expo start
```

---

## 🎯 How It Works

### Session Flow

1. **User selects a session** from `SessionsScreen`
2. **Navigates to `SessionPlayerScreen`**
   - Audio loads from `session.audioUrl`
   - Timer set to `session.durationMinutes`
3. **User presses Play**
   - Audio plays with looping (if audio is shorter than duration)
   - Timer counts down
   - Breathing animation pulses
4. **When timer reaches zero**
   - Audio stops automatically
   - Session saved to AsyncStorage
   - User navigated to `DashboardScreen`
5. **Dashboard displays**
   - Total sessions completed
   - Current rank tier
   - Progress to next rank
   - Earned badges
   - Recent session history

### Rank Calculation

Ranks are calculated based on **rolling time windows**:

```javascript
// From rankCalculator.js
RANK_THRESHOLDS = {
  SILVER: {
    sessionsRequired: 10,
    daysWindow: 30,  // Last 30 days
  },
  GOLD: {
    sessionsRequired: 20,
    daysWindow: 60,  // Last 60 days
  },
  PLATINUM: {
    sessionsRequired: 30,
    daysWindow: 90,  // Last 90 days
  },
}
```

**Example**: To achieve Gold rank, a user must complete at least 20 sessions within the last 60 days.

---

## ⚙️ Customization Guide

### 1. Change Rank Thresholds

Edit `frontend/src/utils/rankCalculator.js`:

```javascript
export const RANK_THRESHOLDS = {
  SILVER: {
    name: 'Silver',
    sessionsRequired: 5,      // ← Change this
    daysWindow: 14,           // ← Change this
    color: '#C0C0C0',
    gradient: ['#B4B4B4', '#E8E8E8'],
    icon: '🥈',
    description: '5 sessions in 14 days',
  },
  // ... add more ranks or modify existing
};
```

### 2. Change Audio URLs

Update your session objects in the backend or modify the fallback URL in `SessionPlayerScreen.js`:

```javascript
const {
  isPlaying,
  // ...
} = usePlayback(
  session.audioUrl || 'YOUR_DEFAULT_AUDIO_URL_HERE',
  session.durationMinutes,
  handleComplete
);
```

### 3. Modify Session Durations

Session durations are controlled by the `session.durationMinutes` field from your backend. Update your session data:

```javascript
// Example session object
{
  _id: '123',
  title: 'Morning Meditation',
  description: 'Start your day with calm',
  durationMinutes: 15,  // ← Change this
  audioUrl: 'https://example.com/audio.mp3',
  theme: 'calm'
}
```

### 4. Customize Colors & Gradients

Edit rank colors in `rankCalculator.js`:

```javascript
SILVER: {
  color: '#C0C0C0',                    // Main color
  gradient: ['#B4B4B4', '#E8E8E8'],   // Gradient colors
  // ...
}
```

### 5. Add More Rank Tiers

Add new ranks to `rankCalculator.js`:

```javascript
export const RANK_THRESHOLDS = {
  BRONZE: {
    name: 'Bronze',
    sessionsRequired: 5,
    daysWindow: 15,
    color: '#CD7F32',
    gradient: ['#B87333', '#CD7F32'],
    icon: '🥉',
    description: '5 sessions in 15 days',
  },
  SILVER: { /* ... */ },
  GOLD: { /* ... */ },
  PLATINUM: { /* ... */ },
  DIAMOND: {
    name: 'Diamond',
    sessionsRequired: 50,
    daysWindow: 120,
    color: '#B9F2FF',
    gradient: ['#00D9FF', '#B9F2FF'],
    icon: '💎',
    description: '50 sessions in 120 days',
  },
};

// Update the order (highest to lowest)
export const RANK_ORDER = ['DIAMOND', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE'];
```

---

## 🔌 API Integration

### Current Setup

The app uses **AsyncStorage** for local persistence. API integration placeholders are included in `storage.js`.

### To Connect to Your Backend

1. **Update `syncSessionToAPI` in `storage.js`**:

```javascript
import api from '../services/api';

export const syncSessionToAPI = async (sessionData) => {
  try {
    const response = await api.post('/sessions/complete', sessionData);
    return response.data;
  } catch (error) {
    console.error('Error syncing to API:', error);
    return { success: false, error: error.message };
  }
};
```

2. **Update `fetchUserStatsFromAPI` in `storage.js`**:

```javascript
export const fetchUserStatsFromAPI = async (userId) => {
  try {
    const response = await api.get(`/users/${userId}/stats`);
    return response.data;
  } catch (error) {
    console.error('Error fetching from API:', error);
    return null;
  }
};
```

3. **Create backend endpoints**:

```javascript
// Backend route example
router.post('/sessions/complete', async (req, res) => {
  const { sessionId, sessionTitle, completedAt, durationMinutes } = req.body;
  // Save to database
  // Return success response
});

router.get('/users/:userId/stats', async (req, res) => {
  // Fetch user stats from database
  // Return stats
});
```

---

## 🎨 UI Customization

### Breathing Animation Speed

Edit `SessionPlayerScreen.js`:

```javascript
Animated.loop(
  Animated.sequence([
    Animated.timing(pulseAnim, {
      toValue: 1.2,
      duration: 3000,  // ← Change duration (milliseconds)
      useNativeDriver: true,
    }),
    Animated.timing(pulseAnim, {
      toValue: 1,
      duration: 3000,  // ← Change duration
      useNativeDriver: true,
    }),
  ])
).start();
```

### Progress Bar Colors

Colors are controlled by the theme context. To override:

```javascript
// In SessionPlayerScreen.js
<Animated.View
  style={[
    styles.progressBar,
    {
      backgroundColor: '#YOUR_COLOR_HERE',  // ← Change this
      // ...
    },
  ]}
/>
```

---

## 📊 Testing the Rank System

### Quick Testing

To test ranks without waiting for real sessions, you can manually add test data:

```javascript
import { addCompletedSession } from './src/utils/storage';

// Add test sessions
const addTestSessions = async () => {
  const now = new Date();
  
  for (let i = 0; i < 15; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i * 2); // Every 2 days
    
    await addCompletedSession({
      sessionId: `test-${i}`,
      sessionTitle: `Test Session ${i}`,
      durationMinutes: 10,
      completedAt: date.toISOString(),
    });
  }
};
```

### Clear Test Data

```javascript
import { clearAllData } from './src/utils/storage';

await clearAllData();
```

---

## 🐛 Troubleshooting

### Audio Not Playing

1. **Check audio URL**: Ensure `session.audioUrl` is valid
2. **Check permissions**: iOS requires audio permissions
3. **Check audio mode**: The hook sets audio mode automatically
4. **Check logs**: Look for errors in console

```javascript
// In usePlayback.js, errors are logged:
console.error('Error loading audio:', err);
```

### Sessions Not Saving

1. **Check AsyncStorage permissions**
2. **Check console for errors**
3. **Verify data structure**:

```javascript
{
  sessionId: string,
  sessionTitle: string,
  completedAt: ISO timestamp,
  durationMinutes: number
}
```

### Rank Not Updating

1. **Refresh dashboard**: Pull down to refresh
2. **Check date calculations**: Ensure device time is correct
3. **Verify session timestamps**: Check `completedAt` values

---

## 📱 Share Functionality

### Customize Share Messages

Edit `rankCalculator.js`:

```javascript
export const generateShareText = (rankName, sessionsCount) => {
  return `YOUR CUSTOM MESSAGE HERE - ${rankName} rank achieved!`;
};
```

Edit `DashboardScreen.js` for session sharing:

```javascript
const handleShareSession = async (session) => {
  const shareText = `YOUR CUSTOM MESSAGE - ${session.sessionTitle}`;
  await Share.share({ message: shareText });
};
```

---

## 🎯 Key Components

### `usePlayback` Hook

**Purpose**: Manage timed audio playback

**Parameters**:
- `audioUrl` (string): URL of audio file
- `durationMinutes` (number): How long to play
- `onComplete` (function): Callback when done

**Returns**:
- `isPlaying` (boolean)
- `isLoading` (boolean)
- `error` (string | null)
- `position` (number): Current position in ms
- `targetDuration` (number): Target duration in ms
- `remainingTime` (number): Time left in ms
- `progress` (number): 0 to 1
- `togglePlayPause` (function)
- `formatTime` (function)

### Storage Functions

- `getCompletedSessions()`: Get all sessions
- `addCompletedSession(data)`: Add new session
- `getUserStats()`: Get total count
- `getSessionsInLastDays(days)`: Filter by date range
- `clearAllData()`: Reset everything

### Rank Calculator

- `calculateUserRank(sessions)`: Get current rank info
- `getEarnedBadges(sessions)`: Get all earned badges
- `generateShareText(rank, count)`: Create share message

---

## 🚀 Next Steps

### Recommended Enhancements

1. **Add streak tracking**: Track consecutive days of meditation
2. **Add achievements**: Special badges for milestones
3. **Add reminders**: Daily notification system
4. **Add session history charts**: Visualize progress over time
5. **Add social features**: Friend leaderboards
6. **Add guided meditations**: Voice-guided sessions
7. **Add background playback**: Continue playing when app is backgrounded

### Backend Integration Checklist

- [ ] Create `/sessions/complete` endpoint
- [ ] Create `/users/:id/stats` endpoint
- [ ] Add session history endpoint
- [ ] Add badge/achievement system
- [ ] Add user profile management
- [ ] Add session analytics

---

## 📝 Notes

- **Audio looping**: If the audio file is shorter than the target duration, it will loop automatically
- **Offline support**: All session data is stored locally first, then synced to API when available
- **Time zones**: All timestamps use ISO format for consistency
- **Performance**: Animations use `useNativeDriver` for 60fps performance

---

## 🎉 Credits

Built with:
- React Native
- Expo
- expo-av (audio playback)
- AsyncStorage (local persistence)
- React Navigation
- expo-linear-gradient

---

## 📄 License

This code is part of your meditation app project. Customize and use as needed!

---

**Happy Meditating! 🧘‍♀️✨**
