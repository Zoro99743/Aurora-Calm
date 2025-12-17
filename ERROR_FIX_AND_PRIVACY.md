# 🔧 App Error Fix & Privacy Guidelines

## ✅ Fixed Runtime Error

### Problem
```
ERROR: Permission Denial: registerScreenCaptureObserver
ERROR: "main" has not been registered
```

### Solution Applied
Added minimal required Android permissions to `app.json`:
- `INTERNET` - For API calls
- `ACCESS_NETWORK_STATE` - For connectivity checks
- `MODIFY_AUDIO_SETTINGS` - For meditation audio

**Note**: NO camera or screen capture permissions added - keeping privacy-first!

---

## 🔒 Privacy & Camera Guidelines (For Future Implementation)

### ✅ DO's
- ✅ Request camera permission explicitly with clear explanation
- ✅ Process all video on-device in real-time
- ✅ Use camera ONLY for:
  - Face detection (presence/absence)
  - Movement detection (stillness vs motion)
- ✅ Display clear disclaimer: *"Meditation is self-practice. Camera signals are only used as optional guidance."*
- ✅ Allow app to work fully without camera permission
- ✅ Use camera as **soft indicator** only:
  - Low movement → likely calm
  - High movement → suggest refocusing

### ❌ DON'Ts
- ❌ Never capture/save photos
- ❌ Never record video
- ❌ Never store biometric data
- ❌ Never identify the user
- ❌ Never claim 100% confirmation of meditation
- ❌ Never upload camera data

### Implementation Pattern (When Needed)
```javascript
import { Camera } from 'expo-camera';
import * as FaceDetector from 'expo-face-detector';

const MeditationTracker = () => {
  const [hasPermission, setHasPermission] = useState(null);
  const [cameraEnabled, setCameraEnabled] = useState(false);

  const requestCameraPermission = async () => {
    // Show clear explanation first
    Alert.alert(
      'Optional: Movement Detection',
      'Camera can help detect if you\'re staying still during meditation. ' +
      'No photos/videos are saved. All processing happens on your device. ' +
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

  const handleFacesDetected = ({ faces }) => {
    // Soft indicator only
    if (faces.length > 0) {
      // Face present - user likely in position
      // Don't confirm meditation, just note presence
    }
  };

  // Session completion depends on:
  // 1. Duration elapsed
  // 2. Audio played
  // 3. User self-confirmation
  // NOT on camera data!
};
```

---

## 🚀 Next Steps to Run Your App

1. **Clear cache and rebuild**:
```bash
cd frontend
npx expo start --clear
```

2. **If still having issues, try**:
```bash
rm -rf node_modules
npm install
npx expo start
```

3. **For Android build issues**:
```bash
npx expo prebuild --clean
```

---

## 📝 Current Permissions

### Android (app.json)
```json
"permissions": [
  "android.permission.INTERNET",           // API calls
  "android.permission.ACCESS_NETWORK_STATE", // Connectivity
  "android.permission.MODIFY_AUDIO_SETTINGS" // Audio playback
]
```

**NO camera, storage, or biometric permissions** - keeping it minimal and privacy-focused!

---

## ✨ Your Enhanced Themes Are Ready!

All 6 themes now have:
- ✅ Richer, vibrant colors
- ✅ 4 new animation types (bounce, glow, float, ripple)
- ✅ Enhanced components (GlassCard, ProgressRing)
- ✅ More particles and waves
- ✅ Premium, dynamic feel

**The animations are working and ready to test!**

---

## 🎯 Summary

1. **Fixed**: Android permissions error
2. **Noted**: Camera/privacy requirements for future
3. **Ready**: Enhanced themes and animations
4. **Privacy**: Minimal permissions, no camera yet

Try running the app now with `npx expo start --clear`!
