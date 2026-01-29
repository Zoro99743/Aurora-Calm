<<<<<<< HEAD
# Aurora Calm - Premium Meditation & Wellness App 🧘‍♀️✨

A comprehensive React Native meditation and wellness application with advanced features including mood tracking, achievements, breathing exercises, sleep stories, and offline downloads.

## 🌟 Features

### Core Features
- **Meditation Sessions** - Guided meditation with customizable timers and ambient sounds
- **Yoga & Asanas** - Complete yoga pose library with detailed instructions
- **Custom Themes** - Multiple beautiful themes with aurora backgrounds
- **3D Avatars** - Customizable user avatars with multiple styles
- **Premium Subscriptions** - Razorpay/Stripe integration for premium features
- **Phone OTP Authentication** 📱 - Secure phone number verification with SMS OTP

### 🆕 New Advanced Features

#### 1. **Mood Tracker & Analytics** 😌
- Log your mood before and after meditation sessions
- Track mood trends over time with beautiful visualizations
- View mood distribution charts
- Get personalized meditation recommendations based on your mood patterns
- Weekly and monthly mood statistics

#### 2. **Achievements & Streaks** 🏆
- **Daily Streak System** - Maintain your meditation practice with streak tracking
- **12 Unlockable Achievements**:
  - First Steps (1 session)
  - Week Warrior (7-day streak)
  - Month Master (30-day streak)
  - Zen Master (100-day streak)
  - Getting Started (10 sessions)
  - Dedicated Practitioner (50 sessions)
  - Meditation Guru (100 sessions)
  - Hour of Peace (60 minutes)
  - Time Master (600 minutes)
  - Early Bird (5 morning sessions)
  - Night Owl (5 evening sessions)
  - Variety Seeker (5 different types)
- **Points System** - Earn points for unlocking achievements
- **Progress Tracking** - See your progress towards each achievement

#### 3. **Guided Breathing Exercises** 🫁
- **5 Breathing Patterns**:
  - Box Breathing (4-4-4-4)
  - 4-7-8 Breathing (calming technique)
  - Deep Breathing (5-5)
  - Energizing Breath (2-2)
  - Calming Breath (4-6)
- Animated breathing circle with color-coded phases
- Haptic feedback for phase transitions
- Cycle counter and session tracking
- Visual phase indicators

#### 4. **Sleep Stories & Bedtime Mode** 🌙
- **8 Curated Sleep Stories**:
  - Forest Walk at Twilight
  - Ocean Waves
  - Under the Starry Sky
  - Mountain Retreat
  - Gentle Rain
  - The Ancient Library
  - Secret Garden
  - Northern Lights
- **8 Ambient Sounds** (Rain, Ocean, Forest, Fire, Wind, Thunder, Birds, Stream)
- **Bedtime Mode** - Reduced brightness and blue light filter
- Favorites system for quick access
- Sleep session tracking and statistics
- Personalized story recommendations

#### 5. **Offline Downloads** 📥
- Download meditation tracks for offline use
- Download sleep stories and ambient sounds
- Storage management with size tracking
- Download progress indicators
- Easy content deletion
- Sync progress when back online

#### 6. **Personalized Meditation Plans** 📅
- AI-powered recommendations based on mood and progress
- Suggested meditation sessions based on your patterns
- Weekly meditation goals
- Progress milestones

#### 7. **Social Features** (Coming Soon) 👥
- Share meditation progress
- Group meditation sessions
- Community challenges
- Leaderboards

#### 8. **Mindfulness Reminders** (Coming Soon) 🔔
- Smart meditation reminders
- Inspirational daily quotes
- Customizable reminder schedules

## 📱 Screens

### Main Screens
- **Home** - Dashboard with quick actions and feature access
- **Meditation** - Browse and play meditation sessions
- **Rewards** - View daily rewards and points
- **Profile** - User settings and avatar customization

### Feature Screens
- **Mood Tracker** - Log moods and view analytics
- **Achievements** - View unlocked achievements and progress
- **Breathing** - Guided breathing exercises
- **Sleep Stories** - Browse and play sleep content
- **Downloads** - Manage offline content
- **Phone Auth** - Phone number verification with OTP
- **Timer** - Customizable meditation timer
- **Yoga** - Yoga poses and sequences
- **Theme Selection** - Choose your preferred theme
- **Avatar Editor** - Customize your 3D avatar
- **Settings** - App preferences and account settings

## 🎨 Design Features

- **Aurora Backgrounds** - Dynamic gradient backgrounds
- **Glassmorphism** - Modern frosted glass UI elements
- **Smooth Animations** - Fluid transitions and micro-interactions
- **Dark Mode Support** - Multiple theme options
- **Responsive Design** - Optimized for all screen sizes
- **Premium Aesthetics** - Beautiful, modern interface

## 🛠️ Technical Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development and build tooling
- **React Navigation** - Navigation system
- **AsyncStorage** - Local data persistence
- **Firebase** - Authentication and backend
- **Expo AV** - Audio playback
- **Expo Haptics** - Haptic feedback
- **Expo Linear Gradient** - Gradient backgrounds
- **Expo Blur** - Blur effects
- **Expo Sensors** - Device sensors
- **React Native SVG** - Vector graphics

## 📦 Context Providers

The app uses React Context for state management:

- **ThemeContext** - Theme and styling
- **AuthContext** - User authentication
- **SessionContext** - Meditation sessions
- **MoodContext** - Mood tracking and analytics
- **AchievementContext** - Achievements and streaks
- **SleepContext** - Sleep stories and bedtime mode
- **DownloadContext** - Offline content management

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Aurora-Calm
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your device:
- Scan the QR code with Expo Go app (iOS/Android)
- Press `i` for iOS simulator
- Press `a` for Android emulator

## 📊 Data Persistence

All user data is stored locally using AsyncStorage:
- Mood history and statistics
- Achievement progress and unlocked badges
- Sleep session history
- Downloaded content metadata
- User preferences and settings
- Meditation session history

## 🎯 Future Enhancements

- [ ] Social features (sharing, groups, challenges)
- [ ] Smart notification system
- [ ] Advanced analytics dashboard
- [ ] Meditation journey planner
- [ ] Community features
- [ ] Integration with health apps
- [ ] Voice-guided meditations
- [ ] Binaural beats
- [ ] Meditation courses
- [ ] Live meditation sessions

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Sanjay**
- Freelance Web Designer & Developer
- Full-Stack Developer

## 🙏 Acknowledgments

- Meditation content and techniques from various mindfulness traditions
- UI/UX inspiration from leading wellness apps
- Community feedback and support

---

**Last Updated:** January 2026 - Premium Features Added (Mood Tracking, Achievements, Breathing Exercises, Sleep Stories, Offline Downloads)

Made with ❤️ and mindfulness
=======
# Aurora Calm — Meditation App (Expo + Express + MongoDB)

Full-stack meditation experience with theming, glassmorphism, audio player, JWT auth, and AI meditation coach.

## Requirements
- Node.js 18+
- MongoDB running locally or in the cloud
- Expo Go on your mobile device (or iOS/Android emulator)

## Backend (Express)
1. `cd backend`
2. `cp env.example .env` and set `MONGO_URI`, `JWT_SECRET`, `OPENAI_API_KEY` (optional for live coach).
3. Install: `npm install`
4. Run dev server: `npm run dev` (defaults to port 4000).

## Frontend (Expo)
1. `cd frontend`
2. Install: `npm install`
3. Update `src/services/api.js` `BASE_URL` to your machine's LAN IP if testing on a device (e.g., `http://192.168.1.10:4000/api`).
4. Start: `npm start` (or `npx expo start`). Scan the QR with Expo Go.

## Features
- JWT login/signup, theme preference persisted server-side.
- Welcome with nature/light/dark theme pick and glass cards.
- Session catalog seeded automatically (nature, light, dark mood sessions).
- Expo AV audio player with timer + seek.
- Futuristic gradients + glassmorphism via `expo-blur` and `LinearGradient`.
- Chatbot coach backed by OpenAI (falls back to local guidance if no key).

## Notes
- Audio uses royalty-free demo URLs; replace with your own streams if desired.
- To persist theme on the backend, PATCH `/api/auth/theme` with `{ theme }` using the stored token.
- If using a device, ensure the backend is reachable over LAN and not `localhost`.

>>>>>>> 23f0b4d423ba139e546fb716a785dc70956f7198
