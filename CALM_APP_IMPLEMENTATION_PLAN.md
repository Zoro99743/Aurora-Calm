# 🧘 CALM-INSPIRED MEDITATION APP - MASTER IMPLEMENTATION PLAN

## 📋 PROJECT OVERVIEW
Transform existing meditation app into a **Calm-level premium product** with rewards, credits, avatars, badges, and secure payments.

---

## ✅ PHASE 1: AUTH & UX ENHANCEMENTS (PRIORITY 1)

### 1.1 Password Toggle (Eye Icon)
- [ ] Add eye/eye-off icon to password fields
- [ ] Implement in `AuthScreen.js` (Login & Register)
- [ ] Use `@expo/vector-icons` Ionicons
- [ ] Calm-style minimal design

### 1.2 Session Time Validation
- [ ] Add validation in session start logic
- [ ] Create animated popup modal component
- [ ] Block sessions < 1 minute
- [ ] Show error message: "Meditation session must be at least 1 minute"

---

## ✅ PHASE 2: AVATAR SYSTEM

### 2.1 Avatar Assets
- [ ] Generate 10 avatar images (meditation-themed)
- [ ] 5 Free avatars
- [ ] 5 Premium avatars
- [ ] Store in `/frontend/assets/avatars/`

### 2.2 Avatar Selection Screen
- [ ] Create `AvatarSelectionScreen.js`
- [ ] Grid layout (2 columns)
- [ ] Show lock icon on premium avatars
- [ ] Display unlock cost (credits or premium)

### 2.3 Avatar Integration
- [ ] Add `avatarId` to Firestore user document
- [ ] Display avatar on Dashboard
- [ ] Display avatar on Profile
- [ ] Display avatar on Settings

### 2.4 Firestore Collection
```javascript
avatars: {
  id: string,
  name: string,
  imageUrl: string,
  isPremium: boolean,
  creditCost: number
}
```

---

## ✅ PHASE 3: BADGES & ACHIEVEMENTS

### 3.1 Badge System
- [ ] Create badge definitions
  - First Session Completed
  - 7-Day Streak
  - 10 Sessions Completed
  - 30 Minutes Total
  - Premium User
  - 50 Sessions
  - 100 Minutes Total

### 3.2 Badge Screen
- [ ] Create `BadgesScreen.js`
- [ ] Show locked/unlocked badges
- [ ] Animated unlock effect
- [ ] Badge progress indicators

### 3.3 Badge Logic
- [ ] Check badge conditions after each session
- [ ] Award credits when badge unlocked
- [ ] Show celebration modal
- [ ] Store in Firestore `userBadges` collection

### 3.4 Firestore Collections
```javascript
badges: {
  id: string,
  title: string,
  description: string,
  condition: string,
  icon: string,
  creditReward: number
}

userBadges: {
  userId: string,
  badgeId: string,
  earnedAt: timestamp
}
```

---

## ✅ PHASE 4: DAILY LOGIN REWARDS

### 4.1 Daily Reward Logic
- [ ] Check `lastLogin` timestamp on app open
- [ ] If new day → show reward popup
- [ ] Increase streak counter
- [ ] Award credits (base: 10, +5 per streak day)
- [ ] Reset streak if > 24 hours gap

### 4.2 Reward Popup
- [ ] Create `DailyRewardModal.js`
- [ ] Animated celebration
- [ ] Show credits earned
- [ ] Show current streak

### 4.3 Firestore Updates
```javascript
users: {
  streak: number,
  lastLogin: timestamp,
  credits: number
}
```

---

## ✅ PHASE 5: MEDITATION QUOTES

### 5.1 Quote Database
- [ ] Create quotes collection in Firestore
- [ ] Add 50+ quotes from:
  - Buddha
  - Swami Vivekananda
  - Patanjali
  - Lao Tzu
  - Rumi
  - Thich Nhat Hanh

### 5.2 Quote Display
- [ ] Daily quote on Dashboard (rotates daily)
- [ ] Quote after session completion
- [ ] Calm typography & fade animation
- [ ] Share quote feature (optional)

### 5.3 Firestore Collection
```javascript
quotes: {
  id: string,
  text: string,
  author: string,
  category: string
}
```

---

## ✅ PHASE 6: CREDIT POINTS SYSTEM

### 6.1 Earning Credits
- [ ] Session completion: 5 credits per session
- [ ] Daily login: 10 + (streak * 5) credits
- [ ] Badge unlock: 20-50 credits per badge
- [ ] Bonus: First session of day: +5 credits

### 6.2 Spending Credits
- [ ] Unlock premium avatars (100 credits each)
- [ ] Unlock premium themes (150 credits)
- [ ] Unlock premium audio (50 credits per track)

### 6.3 Credit Display
- [ ] Show balance on Dashboard (top right)
- [ ] Show balance on Settings
- [ ] Credit history screen (optional)
- [ ] Animated +credits popup after earning

### 6.4 Backend Validation
- [ ] Credits ONLY added via Cloud Functions
- [ ] Frontend cannot modify credits directly
- [ ] Firestore security rules enforce this

---

## ✅ PHASE 7: SETTINGS SCREEN (CALM-STYLE)

### 7.1 Settings Options
- [ ] **Account Section**
  - Change Password
  - Delete Account (with confirmation)
  - Email (read-only)
  
- [ ] **Appearance**
  - Theme: Light / Dark / System
  - Language: English (default)
  
- [ ] **Premium**
  - Premium Status
  - Upgrade to Premium button
  - Benefits list
  
- [ ] **Credits**
  - Current balance
  - Buy Credits button
  - Credit history
  
- [ ] **Other**
  - About
  - Privacy Policy
  - Terms of Service
  - Logout

### 7.2 Change Password
- [ ] Create modal with current + new password
- [ ] Firebase Auth `updatePassword()`
- [ ] Show success/error messages

### 7.3 Delete Account
- [ ] Confirmation modal (2-step)
- [ ] Delete Firestore user data
- [ ] Delete Firebase Auth account
- [ ] Navigate to login

---

## ✅ PHASE 8: PREMIUM SYSTEM

### 8.1 Premium Features
- [ ] All avatars unlocked
- [ ] All themes unlocked
- [ ] All audio tracks unlocked
- [ ] Ad-free experience
- [ ] Exclusive badges
- [ ] Priority support

### 8.2 Premium Screen
- [ ] Create `PremiumScreen.js`
- [ ] Show benefits
- [ ] Pricing (monthly/yearly)
- [ ] Subscribe button
- [ ] Restore purchases button

### 8.3 Premium Logic
- [ ] Check `isPremium` flag in Firestore
- [ ] Show premium badge on profile
- [ ] Unlock all premium content

---

## ✅ PHASE 9: PAYMENT INTEGRATION

### 9.1 Google Play Billing (Premium Subscriptions)
- [ ] Install `expo-in-app-purchases`
- [ ] Configure Play Console products
- [ ] Implement subscription flow
- [ ] Verify purchases server-side
- [ ] Update `isPremium` in Firestore

### 9.2 Razorpay (Credit Purchases)
- [ ] Create Razorpay account
- [ ] Backend API endpoint for payment
- [ ] Frontend Razorpay integration
- [ ] Credit packages:
  - 100 credits: ₹49
  - 250 credits: ₹99
  - 500 credits: ₹179
  - 1000 credits: ₹299

### 9.3 Backend Payment Verification
- [ ] Node.js + Express backend
- [ ] Verify Razorpay signatures
- [ ] Verify Google Play receipts
- [ ] Add credits to Firestore ONLY after verification
- [ ] Log all transactions

---

## ✅ PHASE 10: FIRESTORE SCHEMA & SECURITY

### 10.1 Complete Schema
```javascript
users: {
  uid: string,
  name: string,
  email: string,
  avatarId: string,
  isPremium: boolean,
  credits: number,
  language: 'en',
  theme: 'system' | 'light' | 'dark',
  totalSessions: number,
  totalMinutes: number,
  streak: number,
  lastLogin: timestamp,
  createdAt: timestamp,
  updatedAt: timestamp
}

sessions: {
  id: string,
  userId: string,
  duration: number,
  completed: boolean,
  creditsEarned: number,
  audioId: string,
  createdAt: timestamp
}

avatars: {
  id: string,
  name: string,
  imageUrl: string,
  isPremium: boolean,
  creditCost: number,
  order: number
}

badges: {
  id: string,
  title: string,
  description: string,
  condition: string,
  icon: string,
  creditReward: number
}

userBadges: {
  id: string,
  userId: string,
  badgeId: string,
  earnedAt: timestamp
}

quotes: {
  id: string,
  text: string,
  author: string,
  category: string
}

transactions: {
  id: string,
  userId: string,
  type: 'credit_purchase' | 'subscription',
  amount: number,
  credits: number,
  paymentId: string,
  status: 'pending' | 'completed' | 'failed',
  createdAt: timestamp
}
```

### 10.2 Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users can only read/write their own data
    match /users/{userId} {
      allow read: if request.auth.uid == userId;
      allow update: if request.auth.uid == userId 
                    && !request.resource.data.diff(resource.data).affectedKeys()
                      .hasAny(['credits', 'isPremium', 'totalSessions', 'totalMinutes']);
    }
    
    // Credits can only be modified by backend
    match /users/{userId} {
      allow update: if request.auth.uid == userId 
                    && request.resource.data.credits == resource.data.credits;
    }
    
    // Sessions
    match /sessions/{sessionId} {
      allow read: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
    
    // Read-only collections
    match /avatars/{avatarId} {
      allow read: if request.auth != null;
    }
    
    match /badges/{badgeId} {
      allow read: if request.auth != null;
    }
    
    match /quotes/{quoteId} {
      allow read: if request.auth != null;
    }
    
    // User badges
    match /userBadges/{badgeId} {
      allow read: if request.auth.uid == resource.data.userId;
    }
  }
}
```

---

## ✅ PHASE 11: BACKEND (Node.js + Express)

### 11.1 Backend Structure
```
backend/
├── src/
│   ├── config/
│   │   ├── firebase.js
│   │   └── razorpay.js
│   ├── controllers/
│   │   ├── paymentController.js
│   │   └── creditsController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── payments.js
│   │   └── credits.js
│   └── index.js
├── package.json
└── .env
```

### 11.2 API Endpoints
- `POST /api/payments/razorpay/create-order` - Create Razorpay order
- `POST /api/payments/razorpay/verify` - Verify payment & add credits
- `POST /api/payments/google-play/verify` - Verify subscription
- `POST /api/credits/award` - Award credits (session/badge/login)
- `GET /api/credits/balance/:userId` - Get credit balance

---

## ✅ PHASE 12: OFFLINE MODE

### 12.1 Audio Downloads
- [ ] Download meditation audio to device
- [ ] Use `expo-file-system`
- [ ] Store downloaded files locally
- [ ] Play offline

### 12.2 Session Sync
- [ ] Queue sessions when offline
- [ ] Sync to Firestore when online
- [ ] Use `@react-native-async-storage/async-storage`

---

## ✅ PHASE 13: AI PERSONALIZATION (NO CHATBOT)

### 13.1 Smart Recommendations
- [ ] Recommend sessions based on:
  - Current streak
  - Time of day
  - Previous session types
  - User preferences

### 13.2 Insights
- [ ] "You meditate most at 7 PM"
- [ ] "Your favorite session type: Sleep"
- [ ] "You're on a 7-day streak!"

---

## ✅ PHASE 14: ADMIN DASHBOARD (WEB)

### 14.1 Admin Panel
- [ ] React web app (Vite)
- [ ] Firebase Admin SDK
- [ ] Admin-only access (check email whitelist)

### 14.2 Features
- [ ] View all users
- [ ] View total revenue
- [ ] Manage avatars/badges/quotes
- [ ] View transactions
- [ ] Analytics dashboard

---

## ✅ PHASE 15: PRODUCTION READINESS

### 15.1 Code Quality
- [ ] Remove all console.logs
- [ ] Add error boundaries
- [ ] Add loading states
- [ ] Add error handling
- [ ] Add input validation

### 15.2 Testing
- [ ] Test all payment flows
- [ ] Test offline mode
- [ ] Test on real Android device
- [ ] Test edge cases

### 15.3 Documentation
- [ ] README with setup instructions
- [ ] API documentation
- [ ] Deployment guide
- [ ] User guide

---

## 📂 FOLDER STRUCTURE

```
MEDITATION-APP/
├── frontend/
│   ├── assets/
│   │   ├── avatars/
│   │   ├── badges/
│   │   └── audio/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AvatarCard.js
│   │   │   ├── BadgeCard.js
│   │   │   ├── CreditDisplay.js
│   │   │   ├── DailyRewardModal.js
│   │   │   ├── QuoteCard.js
│   │   │   └── SessionValidationModal.js
│   │   ├── screens/
│   │   │   ├── AuthScreen.js (updated)
│   │   │   ├── DashboardScreen.js (updated)
│   │   │   ├── AvatarSelectionScreen.js (new)
│   │   │   ├── BadgesScreen.js (new)
│   │   │   ├── PremiumScreen.js (new)
│   │   │   ├── CreditStoreScreen.js (new)
│   │   │   └── SettingsScreen.js (updated)
│   │   ├── services/
│   │   │   ├── firebase.js
│   │   │   ├── payments.js
│   │   │   └── credits.js
│   │   └── utils/
│   │       ├── badgeChecker.js
│   │       └── dailyReward.js
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── index.js
│   └── package.json
└── admin-dashboard/
    ├── src/
    └── package.json
```

---

## 🎯 IMPLEMENTATION ORDER

1. ✅ **Password Toggle** (15 min)
2. ✅ **Session Validation** (20 min)
3. ✅ **Avatar System** (1 hour)
4. ✅ **Badges System** (1.5 hours)
5. ✅ **Daily Rewards** (45 min)
6. ✅ **Quotes System** (30 min)
7. ✅ **Credit System** (1 hour)
8. ✅ **Settings Screen** (1 hour)
9. ✅ **Premium Screen** (45 min)
10. ✅ **Payment Integration** (2 hours)
11. ✅ **Backend Setup** (2 hours)
12. ✅ **Firestore Security** (30 min)
13. ✅ **Testing & Polish** (2 hours)

**Total Estimated Time: 12-14 hours**

---

## 🚀 READY TO START!

This plan will transform your meditation app into a **Calm-level premium product** with:
- ✅ Motivation & rewards
- ✅ Credit economy
- ✅ Premium features
- ✅ Secure payments
- ✅ 100% revenue to your bank

**Next Step:** Begin Phase 1 - Auth & UX Enhancements
