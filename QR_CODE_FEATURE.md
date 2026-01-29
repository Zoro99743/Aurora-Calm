# QR Code Feature - Aurora Calm

## Overview
The QR Code feature allows users to generate and share QR codes for various purposes within the Aurora Calm meditation app.

## Features

### 5 QR Code Types Available:

1. **📱 Download App**
   - URL: `https://auroracalm.app/download`
   - Purpose: Share the app with friends and family
   - Use Case: Marketing, word-of-mouth promotion

2. **🌐 Visit Website**
   - URL: `https://www.auroracalm.com`
   - Purpose: Direct users to the official website
   - Use Case: Information sharing, marketing materials

3. **📧 Contact Us**
   - URL: `mailto:support@auroracalm.com`
   - Purpose: Quick access to customer support
   - Use Case: Help desk, customer service

4. **⭐ Unlock Premium**
   - URL: `https://auroracalm.app/premium`
   - Purpose: Direct link to premium subscription
   - Use Case: Upgrade promotions, premium features showcase

5. **👤 My Profile**
   - URL: `https://auroracalm.app/user/{userId}`
   - Purpose: Share your meditation journey with others
   - Use Case: Social sharing, community building

## How to Access

### From Profile Screen:
1. Open the app
2. Navigate to **Profile** tab
3. Tap on **QR Codes** in the menu

### From Settings Screen:
1. Open the app
2. Navigate to **Settings**
3. Under **Support** section, tap **QR Codes**

## Features & Functionality

### Visual Design
- **Beautiful gradient backgrounds** for each QR type
- **Unique color schemes** to differentiate QR types
- **App logo** embedded in the center of each QR code
- **Smooth animations** and haptic feedback

### Actions Available
1. **Share QR Code** - Share via native share sheet
2. **Copy Link** - Copy the URL to clipboard
3. **Switch QR Types** - Easily switch between different QR codes

### User Experience
- **Tap to select** different QR code types
- **Visual feedback** with checkmarks and border highlights
- **Haptic feedback** on interactions
- **Responsive design** adapts to different screen sizes

## Technical Details

### Dependencies
- `react-native-qrcode-svg` - QR code generation
- `expo-haptics` - Haptic feedback
- `expo-linear-gradient` - Beautiful gradients

### Screen Location
- File: `src/screens/QRCodeScreen.js`
- Navigation: Added to Stack Navigator as `QRCode`

### Integration Points
- Profile Screen menu
- Settings Screen support section

## Customization

To update the URLs in the QR codes, edit the `qrTypes` array in `QRCodeScreen.js`:

```javascript
const qrTypes = [
  {
    id: 'download',
    title: 'Download App',
    url: 'YOUR_DOWNLOAD_URL_HERE',
    // ... other properties
  },
  // ... other QR types
];
```

## Future Enhancements

Potential improvements:
- [x] Save QR codes as images to device
- [ ] Custom QR code colors
- [ ] Dynamic QR codes with analytics
- [ ] Social media specific QR codes
- [ ] Event/session specific QR codes
- [x] QR code scanning functionality

## Notes

- All URLs are currently placeholder links
- Update URLs before production deployment
- QR codes are generated in real-time
- Works offline (QR generation only, not URL access)

---

**Version:** 1.0.0  
**Last Updated:** January 27, 2026  
**Feature Status:** ✅ Active
