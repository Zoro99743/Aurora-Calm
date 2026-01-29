# 🏗️ Architecture Overview

## System Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER JOURNEY                              │
└─────────────────────────────────────────────────────────────────┘

    ┌──────────────┐
    │   Welcome    │
    │   Screen     │
    └──────┬───────┘
           │
           ▼
    ┌──────────────┐
    │     Auth     │
    │   Screen     │
    └──────┬───────┘
           │
           ▼
    ┌──────────────┐       ┌──────────────┐
    │   Sessions   │◄─────►│  Dashboard   │
    │   Screen     │       │   Screen     │
    └──────┬───────┘       └──────┬───────┘
           │                      │
           │                      │
           ▼                      ▼
    ┌──────────────┐       ┌──────────────┐
    │Session Player│       │ Share Badge  │
    │   Screen     │       │  /Session    │
    └──────┬───────┘       └──────────────┘
           │
           ▼
    ┌──────────────┐
    │  Dashboard   │
    │   (Auto)     │
    └──────────────┘
```

---

## Component Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         SCREENS                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  SessionsScreen          SessionPlayerScreen      DashboardScreen│
│  ┌──────────────┐       ┌──────────────┐       ┌──────────────┐│
│  │ - Session    │       │ - usePlayback│       │ - User Stats ││
│  │   List       │       │ - Timer      │       │ - Rank Info  ││
│  │ - Dashboard  │       │ - Progress   │       │ - Badges     ││
│  │   Button     │       │ - Animation  │       │ - History    ││
│  └──────────────┘       └──────────────┘       └──────────────┘│
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                         HOOKS                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  usePlayback                                                     │
│  ┌────────────────────────────────────────────────────────┐    │
│  │ - Audio loading (expo-av)                              │    │
│  │ - Timer management (setInterval)                       │    │
│  │ - Play/Pause control                                   │    │
│  │ - Progress tracking                                    │    │
│  │ - Completion callback                                  │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                         UTILITIES                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  storage.js                    rankCalculator.js                │
│  ┌──────────────────┐         ┌──────────────────┐            │
│  │ - AsyncStorage   │         │ - Calculate Rank │            │
│  │ - Get Sessions   │         │ - Get Badges     │            │
│  │ - Add Session    │         │ - Progress       │            │
│  │ - Get Stats      │         │ - Share Text     │            │
│  │ - API Sync       │         │ - Thresholds     │            │
│  └──────────────────┘         └──────────────────┘            │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                         COMPONENTS                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  GlassCard          AnimatedBadge         ProgressRing          │
│  ┌──────────┐      ┌──────────┐         ┌──────────┐          │
│  │ Existing │      │ Shimmer  │         │ Circular │          │
│  │ Component│      │ Rotation │         │ Progress │          │
│  └──────────┘      │ Glow     │         │ SVG      │          │
│                    └──────────┘         └──────────┘          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    SESSION COMPLETION FLOW                       │
└─────────────────────────────────────────────────────────────────┘

User Selects Session
        │
        ▼
SessionPlayerScreen
        │
        ├─► usePlayback Hook
        │   ├─► Load Audio (expo-av)
        │   ├─► Start Timer
        │   └─► Track Progress
        │
        ▼
Timer Reaches Zero
        │
        ├─► onComplete Callback
        │
        ▼
addCompletedSession()
        │
        ├─► Save to AsyncStorage
        │   └─► {sessionId, title, completedAt, duration}
        │
        ├─► syncSessionToAPI() [Optional]
        │   └─► POST /api/sessions/complete
        │
        └─► updateUserStats()
            └─► {totalSessions, lastUpdated}
        
        ▼
Navigate to Dashboard
        │
        ▼
DashboardScreen
        │
        ├─► getCompletedSessions()
        ├─► getUserStats()
        ├─► calculateUserRank(sessions)
        │   └─► Returns: {rank, progress, nextRank, ...}
        └─► getEarnedBadges(sessions)
            └─► Returns: [{rank, name, icon, ...}, ...]
```

---

## Rank Calculation Logic

```
┌─────────────────────────────────────────────────────────────────┐
│                    RANK CALCULATION                              │
└─────────────────────────────────────────────────────────────────┘

Input: Array of completed sessions with timestamps

Step 1: Check PLATINUM (highest)
        ├─► Get sessions in last 90 days
        ├─► Count >= 30?
        └─► Yes → Assign PLATINUM rank

Step 2: Check GOLD
        ├─► Get sessions in last 60 days
        ├─► Count >= 20?
        └─► Yes → Assign GOLD rank

Step 3: Check SILVER
        ├─► Get sessions in last 30 days
        ├─► Count >= 10?
        └─► Yes → Assign SILVER rank

Step 4: Default to BEGINNER
        └─► No rank achieved yet

Calculate Progress to Next Rank:
        ├─► If at max rank → progress = 100%
        ├─► Else → progress = current / required
        └─► Return: {rank, progress, nextRank, ...}

Output: Rank info object
```

---

## Storage Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    ASYNCSTORAGE STRUCTURE                        │
└─────────────────────────────────────────────────────────────────┘

@meditation_completed_sessions
├─► Array of completed session objects
└─► [
      {
        sessionId: "abc123",
        sessionTitle: "Morning Meditation",
        completedAt: "2025-12-12T07:30:00.000Z",
        durationMinutes: 10
      },
      ...
    ]

@meditation_user_stats
├─► User statistics object
└─► {
      totalSessions: 25,
      lastUpdated: "2025-12-12T08:00:00.000Z"
    }
```

---

## Animation System

```
┌─────────────────────────────────────────────────────────────────┐
│                    ANIMATIONS                                    │
└─────────────────────────────────────────────────────────────────┘

SessionPlayerScreen
├─► Breathing Circle
│   ├─► Scale: 1.0 → 1.2 → 1.0 (3s each)
│   ├─► Loop: Infinite
│   └─► Only when playing
│
├─► Progress Bar
│   ├─► Width: 0% → 100%
│   ├─► Duration: Follows audio position
│   └─► Smooth interpolation
│
└─► Fade In
    ├─► Opacity: 0 → 1
    └─► Duration: 800ms

DashboardScreen
├─► Avatar
│   ├─► Scale: 0.8 → 1.0
│   ├─► Spring animation
│   └─► On mount
│
├─► Slide Up
│   ├─► TranslateY: 50 → 0
│   ├─► Duration: 600ms
│   └─► Rank card
│
└─► Fade In
    ├─► Opacity: 0 → 1
    └─► Duration: 800ms

AnimatedBadge
├─► Rotation
│   ├─► Rotate: 0° → 360°
│   ├─► Duration: 800ms
│   └─► On mount
│
├─► Shimmer
│   ├─► Opacity: 0.3 → 1.0 → 0.3
│   ├─► Duration: 2s each
│   └─► Loop: Infinite
│
└─► Scale
    ├─► Scale: 0 → 1
    └─► Spring animation

ProgressRing
└─► Circle Fill
    ├─► StrokeDashoffset: circumference → 0
    ├─► Duration: 1000ms
    └─► Smooth curve
```

---

## Technology Stack

```
┌─────────────────────────────────────────────────────────────────┐
│                    DEPENDENCIES                                  │
└─────────────────────────────────────────────────────────────────┘

Core
├─► React Native 0.73.6
├─► Expo ~50.0.0
└─► React 18.2.0

Navigation
├─► @react-navigation/native ^6.1.10
└─► @react-navigation/native-stack ^6.9.18

Audio
└─► expo-av ~14.0.2

Storage
└─► @react-native-async-storage/async-storage ^1.23.1

UI Components
├─► expo-linear-gradient ~12.7.2
├─► expo-blur ~13.0.2
├─► react-native-svg 14.1.0
└─► @react-native-community/slider 4.4.4

Utilities
├─► axios ^1.6.7
└─► react-native-gesture-handler ~2.14.0
```

---

## File Dependencies

```
SessionPlayerScreen.js
├─► usePlayback (hook)
├─► addCompletedSession (storage)
├─► syncSessionToAPI (storage)
├─► GradientBackground (component)
├─► GlassCard (component)
└─► ThemeContext (context)

DashboardScreen.js
├─► getCompletedSessions (storage)
├─► getUserStats (storage)
├─► getSessionsInLastDays (storage)
├─► calculateUserRank (rankCalculator)
├─► getEarnedBadges (rankCalculator)
├─► generateShareText (rankCalculator)
├─► GradientBackground (component)
├─► GlassCard (component)
├─► ThemeContext (context)
└─► AuthContext (context)

usePlayback.js
└─► expo-av (Audio)

storage.js
├─► @react-native-async-storage/async-storage
└─► api (services) [for future use]

rankCalculator.js
└─► (no dependencies)

AnimatedBadge.js
└─► expo-linear-gradient

ProgressRing.js
└─► react-native-svg
```

---

## API Integration Points

```
┌─────────────────────────────────────────────────────────────────┐
│                    API ENDPOINTS (Future)                        │
└─────────────────────────────────────────────────────────────────┘

POST /api/sessions/complete
├─► Body: {sessionId, sessionTitle, completedAt, durationMinutes}
├─► Response: {success: true, session: {...}}
└─► Called from: syncSessionToAPI()

GET /api/users/:userId/stats
├─► Response: {totalSessions, completedSessions: [...]}
└─► Called from: fetchUserStatsFromAPI()

GET /api/sessions
├─► Response: {sessions: [...]}
└─► Called from: SessionsScreen (existing)
```

---

## Testing Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    TESTING WORKFLOW                              │
└─────────────────────────────────────────────────────────────────┘

1. Add Mock Sessions
   └─► Use addCompletedSession() with past dates

2. Check Storage
   └─► Use getCompletedSessions()

3. Verify Rank Calculation
   └─► Use calculateUserRank(sessions)

4. Test Dashboard
   └─► Navigate to Dashboard
   └─► Verify rank display
   └─► Check progress bars

5. Test Session Flow
   └─► Select session
   └─► Play audio
   └─► Wait for completion
   └─► Verify navigation to Dashboard

6. Test Sharing
   └─► Share session
   └─► Share badge

7. Clear Data
   └─► Use clearAllData()
```

---

This architecture provides:
- ✅ Separation of concerns
- ✅ Reusable components
- ✅ Modular utilities
- ✅ Offline-first design
- ✅ API-ready structure
- ✅ Rich animations
- ✅ Easy testing
