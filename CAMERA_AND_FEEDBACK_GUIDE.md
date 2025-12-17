# 📸 Camera Permissions & 📝 Feedback System

## ✅ What's Been Added

### 1. **Camera Permissions** 📸

#### iOS Configuration
Added to `app.json`:
```json
"infoPlist": {
  "NSCameraUsageDescription": "This meditation research app uses your camera ONLY to detect stillness during meditation. No photos or videos are saved. All processing happens on your device.",
  "NSMicrophoneUsageDescription": "Optional: Used only for ambient sound detection during meditation sessions."
}
```

#### Android Configuration
Added to `app.json`:
```json
"permissions": [
  "android.permission.INTERNET",
  "android.permission.ACCESS_NETWORK_STATE",
  "android.permission.MODIFY_AUDIO_SETTINGS",
  "android.permission.CAMERA"
]
```

#### Package Installed
```bash
npm install expo-camera
```

---

### 2. **Feedback Form** 📝

Created a comprehensive feedback system with:

#### Features
- ✅ **4 Feedback Types**:
  - 🐛 Bug Report
  - 💡 Feature Request
  - 💬 General Feedback
  - ❤️ Appreciation

- ✅ **5-Star Rating System**
  - Visual star selection
  - Emoji feedback based on rating

- ✅ **Form Fields**:
  - Subject (100 chars max)
  - Message (1000 chars max with counter)
  - Optional email for follow-up

- ✅ **Beautiful UI**:
  - Theme-aware colors
  - Animated entrance
  - Glass morphism cards
  - Gradient submit button

- ✅ **Privacy Notice**:
  - Clear confidentiality message
  - Privacy-focused design

#### Navigation
- Added to main navigation stack
- Accessible from Dashboard via "📝 Send Feedback" button

---

## 🔒 Privacy & Camera Guidelines

### Camera Usage Rules

#### ✅ DO's
1. **Request permission explicitly** with clear explanation
2. **Process all video on-device** in real-time
3. **Use camera ONLY for**:
   - Face detection (presence/absence)
   - Movement detection (stillness vs motion)
4. **Display disclaimer**: *"Meditation is self-practice. Camera signals are only used as optional guidance."*
5. **Allow app to work fully** without camera permission
6. **Use as soft indicator**:
   - Low movement → likely calm
   - High movement → suggest refocusing

#### ❌ DON'Ts
1. ❌ Never capture/save photos
2. ❌ Never record video
3. ❌ Never store biometric data
4. ❌ Never identify the user
5. ❌ Never claim 100% confirmation of meditation
6. ❌ Never upload camera data

### Implementation Pattern (For Future Use)

```javascript
import { Camera } from 'expo-camera';
import * as FaceDetector from 'expo-face-detector';

const MeditationTracker = () => {
  const [hasPermission, setHasPermission] = useState(null);
  const [cameraEnabled, setCameraEnabled] = useState(false);

  const requestCameraPermission = async () => {
    Alert.alert(
      'Optional: Movement Detection',
      'Camera can help detect if you\'re staying still during meditation.\n\n' +
      '✓ No photos/videos saved\n' +
      '✓ All processing on your device\n' +
      '✓ Optional feature\n\n' +
      'You can skip this and the app will work normally.',
      [
        { text: 'Skip', onPress: () => setCameraEnabled(false) },
        { 
          text: 'Enable', 
          onPress: async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === 'granted');
            setCameraEnabled(status === 'granted');
          }
        }
      ]
    );
  };

  // Session completion depends on:
  // 1. Duration elapsed ✓
  // 2. Audio played ✓
  // 3. User self-confirmation ✓
  // NOT on camera data!
};
```

---

## 📝 Feedback Form Usage

### For Users
1. Navigate to Dashboard
2. Tap "📝 Send Feedback" button
3. Select feedback type
4. Rate your experience (1-5 stars)
5. Enter subject and message
6. Optionally add email
7. Submit

### For Developers

#### Accessing Feedback Data
Currently logs to console. To save to backend:

```javascript
// In FeedbackScreen.js, replace the console.log with:
const response = await axios.post(
  'YOUR_BACKEND_URL/api/feedback',
  feedbackData
);
```

#### Feedback Data Structure
```javascript
{
  type: 'bug' | 'feature' | 'general' | 'praise',
  rating: 1-5,
  subject: string,
  message: string,
  email: string (optional),
  userId: string,
  userName: string,
  timestamp: ISO string,
  appVersion: string
}
```

---

## 🚀 Next Steps

### 1. Rebuild the App
```bash
cd frontend
npx expo prebuild --clean
npx expo start --clear
```

### 2. Test Camera Permissions
- App will request camera permission when needed
- Test both "Allow" and "Deny" scenarios
- Ensure app works without camera

### 3. Test Feedback Form
- Navigate to Dashboard
- Click "📝 Send Feedback"
- Fill out form
- Check console for submitted data

### 4. Backend Integration (Optional)
Create an endpoint to receive feedback:

```javascript
// backend/routes/feedback.js
router.post('/feedback', async (req, res) => {
  const { type, rating, subject, message, email, userId } = req.body;
  
  // Save to database
  const feedback = new Feedback({
    type,
    rating,
    subject,
    message,
    email,
    userId,
    createdAt: new Date()
  });
  
  await feedback.save();
  
  res.json({ success: true, message: 'Feedback received' });
});
```

---

## 📊 Files Modified/Created

### Modified
- ✅ `frontend/app.json` - Added camera permissions
- ✅ `frontend/App.js` - Added Feedback screen to navigation
- ✅ `frontend/src/screens/DashboardScreen.js` - Added feedback button

### Created
- ✅ `frontend/src/screens/FeedbackScreen.js` - Complete feedback form
- ✅ `CAMERA_AND_FEEDBACK_GUIDE.md` - This documentation

### Dependencies
- ✅ `expo-camera` - Installed for future camera features

---

## 🎨 Feedback Form Features

### Visual Design
- **Theme-Aware**: Adapts to all 6 themes
- **Animated**: Entrance animations with float effects
- **Glass Morphism**: Beautiful glass cards
- **Gradient Buttons**: Premium submit button
- **Responsive**: Works on all screen sizes

### User Experience
- **Clear Labels**: Easy to understand
- **Validation**: Ensures all required fields
- **Character Counter**: Shows remaining characters
- **Success Feedback**: Confirmation alert
- **Form Reset**: Clears after submission

### Privacy
- **Confidential**: Clear privacy message
- **Optional Email**: Not required
- **Secure**: Data handled responsibly

---

## 🔧 Troubleshooting

### Camera Permission Issues
```bash
# If camera permission not working:
npx expo prebuild --clean
```

### Feedback Not Submitting
- Check console for errors
- Verify navigation is working
- Ensure all fields are filled

### Build Errors
```bash
# Clear everything and rebuild:
rm -rf node_modules
npm install
npx expo start --clear
```

---

## ✨ Summary

You now have:
1. ✅ **Camera permissions** configured (iOS & Android)
2. ✅ **Privacy-focused** camera usage guidelines
3. ✅ **Beautiful feedback form** with ratings
4. ✅ **Easy access** from Dashboard
5. ✅ **Theme-aware** design
6. ✅ **Complete documentation**

**Ready to collect user feedback and prepare for meditation tracking!** 🎉

---

Made with ❤️ for better user experience
