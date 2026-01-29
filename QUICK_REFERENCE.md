# 🎯 Quick Customization Reference

## Most Common Changes

### 1. Change Rank Requirements
**File**: `frontend/src/utils/rankCalculator.js`
```javascript
export const RANK_THRESHOLDS = {
  SILVER: {
    sessionsRequired: 10,  // ← CHANGE THIS
    daysWindow: 30,        // ← CHANGE THIS
  },
  // ...
}
```

### 2. Change Audio URLs
**File**: `frontend/src/screens/SessionPlayerScreen.js` (line ~70)
```javascript
usePlayback(
  session.audioUrl || 'YOUR_DEFAULT_URL_HERE',  // ← CHANGE THIS
  session.durationMinutes,
  handleComplete
);
```

### 3. Change Session Durations
**File**: Your backend session data
```javascript
{
  durationMinutes: 15,  // ← CHANGE THIS
}
```

### 4. Change Rank Colors
**File**: `frontend/src/utils/rankCalculator.js`
```javascript
SILVER: {
  color: '#C0C0C0',                    // ← CHANGE THIS
  gradient: ['#B4B4B4', '#E8E8E8'],   // ← CHANGE THIS
}
```

### 5. Change Share Messages
**File**: `frontend/src/utils/rankCalculator.js` (line ~120)
```javascript
export const generateShareText = (rankName, sessionsCount) => {
  return `YOUR MESSAGE HERE`;  // ← CHANGE THIS
};
```

### 6. Change Breathing Animation Speed
**File**: `frontend/src/screens/SessionPlayerScreen.js` (line ~90)
```javascript
Animated.timing(pulseAnim, {
  duration: 3000,  // ← CHANGE THIS (milliseconds)
})
```

### 7. Add API Integration
**File**: `frontend/src/utils/storage.js` (lines 90-110)
```javascript
export const syncSessionToAPI = async (sessionData) => {
  // REPLACE THIS FUNCTION
  const response = await api.post('/sessions/complete', sessionData);
  return response.data;
};
```

---

## File Quick Reference

| What to Change | File | Line(s) |
|----------------|------|---------|
| Rank thresholds | `utils/rankCalculator.js` | 10-40 |
| Audio URLs | `screens/SessionPlayerScreen.js` | 70 |
| Share messages | `utils/rankCalculator.js` | 120 |
| API endpoints | `utils/storage.js` | 90-110 |
| Animation speed | `screens/SessionPlayerScreen.js` | 90-100 |
| Colors | `utils/rankCalculator.js` | 10-40 |
| Session structure | Backend data | N/A |

---

## Testing Commands

```javascript
// Add test sessions (in console or component)
import { addCompletedSession } from './src/utils/storage';

// Add 15 test sessions
for (let i = 0; i < 15; i++) {
  const date = new Date();
  date.setDate(date.getDate() - (i * 2));
  await addCompletedSession({
    sessionId: `test-${i}`,
    sessionTitle: `Test ${i}`,
    durationMinutes: 10,
    completedAt: date.toISOString(),
  });
}

// Clear all data
import { clearAllData } from './src/utils/storage';
await clearAllData();
```

---

## Session Object Structure

```javascript
{
  _id: 'unique-id',
  title: 'Session Title',
  description: 'Session description',
  durationMinutes: 10,
  audioUrl: 'https://example.com/audio.mp3',
  theme: 'calm'
}
```

---

## Navigation Flow

```
Sessions Screen
    ↓ (select session)
Player Screen
    ↓ (complete session)
Dashboard Screen
    ↓ (view stats & badges)
```

---

## Key Functions

```javascript
// Storage
getCompletedSessions()
addCompletedSession(data)
getUserStats()
getSessionsInLastDays(days)

// Rank
calculateUserRank(sessions)
getEarnedBadges(sessions)

// Playback Hook
usePlayback(url, duration, onComplete)
```

---

## Common Issues

| Issue | Solution |
|-------|----------|
| Audio not playing | Check `audioUrl` is valid HTTPS |
| Rank not updating | Pull down to refresh dashboard |
| Sessions not saving | Check AsyncStorage permissions |
| Wrong time calculations | Ensure device time is correct |

---

## Dependencies Required

```json
{
  "expo-av": "~14.0.2",
  "@react-native-async-storage/async-storage": "^1.23.1",
  "expo-linear-gradient": "~12.7.2",
  "@react-navigation/native": "^6.1.10",
  "@react-navigation/native-stack": "^6.9.18"
}
```

---

**For detailed documentation, see `FEATURES_GUIDE.md`**
