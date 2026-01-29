# 🎨 Theme Animations System

> **Premium intro-like animations that adapt to every theme**

## 📖 Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Features](#features)
- [Documentation](#documentation)
- [Examples](#examples)
- [Architecture](#architecture)
- [Customization](#customization)

---

## 🌟 Overview

The Theme Animations System brings your meditation app to life with **dynamic, intro-like animations** that automatically adapt to each theme. Every theme has unique animation configurations for timing, colors, and effects.

### What You Get

✨ **6 Unique Theme Animations**
- Aurora, Ocean, Sunset, Midnight, Nature, Light

🎭 **5 Animation Types**
- Entrance (fade, scale, slide)
- Pulse (breathing effects)
- Shimmer (light sweeps)
- Waves (expanding circles)
- Particles (floating elements)

⚡ **Performance Optimized**
- Native driver enabled
- 60fps smooth animations
- Low memory footprint

🎯 **Easy Integration**
- One-line wrapper component
- Convenient hooks
- Pre-built styles

---

## 🚀 Quick Start

### 1. Wrap Your Screen

```javascript
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';

const MyScreen = () => (
  <AnimatedThemeWrapper>
    {/* Your content */}
  </AnimatedThemeWrapper>
);
```

### 2. Add Pulse to Buttons

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const MyButton = () => {
  const { pulseStyle } = useThemeAnimations({ enablePulse: true });
  
  return (
    <Animated.View style={pulseStyle}>
      <Button title="Click Me!" />
    </Animated.View>
  );
};
```

### 3. Done! 🎉

Your app now has premium animations that adapt to every theme.

---

## ✨ Features

### Entrance Animations
Smooth fade-in, scale-in, and slide-in effects when screens load.

```javascript
const { entranceStyle } = useThemeAnimations({ enableEntrance: true });
<Animated.View style={entranceStyle}>...</Animated.View>
```

### Pulse Effects
Breathing animations perfect for buttons and interactive elements.

```javascript
const { pulseStyle } = useThemeAnimations({ enablePulse: true });
<Animated.View style={pulseStyle}>...</Animated.View>
```

### Wave Animations
Expanding circular waves in theme colors for backgrounds.

```javascript
const waves = useWaveAnimations();
{waves.map((wave, i) => (
  <Animated.View style={{ 
    backgroundColor: wave.color,
    transform: [{ scale: wave.scale }],
    opacity: wave.opacity 
  }} />
))}
```

### Particle Effects
Floating particles that rise from bottom to top.

```javascript
const particles = useParticleAnimations();
{particles.map((particle, i) => (
  <Animated.View style={{
    backgroundColor: particle.color,
    transform: [{ translateY: particle.translateY }],
    opacity: particle.opacity
  }} />
))}
```

### Shimmer Effects
Light sweep effects across the screen.

```javascript
<AnimatedThemeWrapper enableAnimations={true}>
  {/* Shimmer automatically included */}
</AnimatedThemeWrapper>
```

---

## 📚 Documentation

### Complete Guides

1. **[THEME_ANIMATIONS_QUICKSTART.md](./THEME_ANIMATIONS_QUICKSTART.md)**
   - 5-minute integration guide
   - Common patterns
   - Quick troubleshooting

2. **[THEME_ANIMATIONS_GUIDE.md](./THEME_ANIMATIONS_GUIDE.md)**
   - Comprehensive documentation
   - All animation types explained
   - Advanced examples
   - Performance tips
   - Best practices

3. **[THEME_ANIMATIONS_SUMMARY.md](./THEME_ANIMATIONS_SUMMARY.md)**
   - Implementation summary
   - What was added
   - Files created/modified
   - Next steps

### API Reference

#### Components

**AnimatedThemeWrapper**
```javascript
<AnimatedThemeWrapper 
  enableAnimations={boolean}  // default: true
>
  {children}
</AnimatedThemeWrapper>
```

#### Hooks

**useThemeAnimations**
```javascript
const {
  fadeAnim,           // Animated.Value
  scaleAnim,          // Animated.Value
  slideAnim,          // Animated.Value
  pulseAnim,          // Animated.Value
  shimmerAnim,        // Animated.Value
  rotateAnim,         // Animated.Value
  entranceStyle,      // Combined entrance style
  pulseStyle,         // Pulse animation style
  rotateStyle,        // Rotation style
  startRotation,      // Function
  startPulse,         // Function
  startShimmer,       // Function
  createStaggeredEntrance, // Function
  animations,         // Theme animation config
} = useThemeAnimations({
  enableEntrance: boolean,  // default: true
  enablePulse: boolean,     // default: false
  enableShimmer: boolean,   // default: false
  autoStart: boolean,       // default: true
});
```

**useWaveAnimations**
```javascript
const waves = useWaveAnimations(count); // count optional
// Returns array of { scale, opacity, color }
```

**useParticleAnimations**
```javascript
const particles = useParticleAnimations(count); // count optional
// Returns array of { translateY, opacity, color }
```

---

## 💡 Examples

### Example 1: Full-Screen Animations

```javascript
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';

const WelcomeScreen = () => (
  <AnimatedThemeWrapper>
    <View>
      <Text>Welcome!</Text>
    </View>
  </AnimatedThemeWrapper>
);
```

### Example 2: Pulsing CTA Button

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const CTAButton = () => {
  const { pulseStyle } = useThemeAnimations({ enablePulse: true });
  
  return (
    <Animated.View style={pulseStyle}>
      <TouchableOpacity>
        <Text>Get Started</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};
```

### Example 3: Staggered List

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const AnimatedList = ({ items }) => {
  const { createStaggeredEntrance } = useThemeAnimations();
  const itemAnims = createStaggeredEntrance(items, 100);
  
  return (
    <View>
      {items.map((item, i) => (
        <Animated.View
          key={i}
          style={{
            opacity: itemAnims[i].opacity,
            transform: [{ translateY: itemAnims[i].translateY }]
          }}
        >
          <Text>{item.text}</Text>
        </Animated.View>
      ))}
    </View>
  );
};
```

### Example 4: Rotating Logo

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const Logo = () => {
  const { rotateStyle, startRotation } = useThemeAnimations();
  
  useEffect(() => {
    startRotation(10000); // 10 seconds per rotation
  }, []);
  
  return (
    <Animated.View style={rotateStyle}>
      <Image source={require('./logo.png')} />
    </Animated.View>
  );
};
```

---

## 🏗️ Architecture

```
Theme Context
    ↓
Animation Config (per theme)
    ↓
Components & Hooks
    ↓
Your App Screens
```

### Files Structure

```
frontend/src/
├── contexts/
│   └── ThemeContext.js          # Theme configs with animations
├── components/
│   └── AnimatedThemeWrapper.js  # Wrapper component
├── hooks/
│   └── useThemeAnimations.js    # Animation hooks
└── screens/
    ├── WelcomeScreen.js         # Example implementation
    └── AnimationDemoScreen.js   # Full demo
```

### Theme Animation Config

Each theme includes:

```javascript
{
  animations: {
    entrance: {
      fadeInDuration: 1000,
      scaleInDuration: 800,
      slideInDuration: 600,
      staggerDelay: 100,
    },
    pulse: {
      enabled: true,
      duration: 2000,
      scale: 1.05,
    },
    shimmer: {
      enabled: true,
      duration: 3000,
      opacity: 0.3,
    },
    wave: {
      enabled: true,
      count: 3,
      duration: 4000,
      colors: ['#color1', '#color2'],
    },
    particles: {
      enabled: true,
      count: 5,
      colors: ['#color1', '#color2'],
    }
  }
}
```

---

## 🎨 Customization

### Modify Theme Animations

Edit `frontend/src/contexts/ThemeContext.js`:

```javascript
aurora: {
  // ... theme colors
  animations: {
    entrance: {
      fadeInDuration: 1500,  // Slower fade
      // ...
    },
    pulse: {
      scale: 1.1,  // Stronger pulse
      // ...
    }
  }
}
```

### Create Custom Animations

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const MyComponent = () => {
  const { fadeAnim, scaleAnim } = useThemeAnimations();
  
  // Use individual animation values
  const customStyle = {
    opacity: fadeAnim,
    transform: [
      { scale: scaleAnim },
      { rotate: '45deg' }  // Add custom transform
    ]
  };
  
  return <Animated.View style={customStyle}>...</Animated.View>;
};
```

### Disable Animations

```javascript
// Per component
<AnimatedThemeWrapper enableAnimations={false}>

// Per hook
const { entranceStyle } = useThemeAnimations({ autoStart: false });

// Per theme (in ThemeContext.js)
animations: {
  pulse: { enabled: false },
  wave: { enabled: false },
}
```

---

## 🎯 Theme Comparison

| Theme | Speed | Pulse | Waves | Particles | Best For |
|-------|-------|-------|-------|-----------|----------|
| Aurora ✨ | Medium | Moderate | 3 | 5 | Balanced, elegant |
| Ocean 🌊 | Fast | Strong | 4 | 6 | Energetic, flowing |
| Sunset 🌅 | Slow | Medium | 3 | 4 | Warm, calming |
| Midnight 🌙 | Very Slow | Strong | 3 | 7 | Mysterious, deep |
| Nature 🌿 | Medium | Subtle | 4 | 5 | Organic, natural |
| Light ☀️ | Very Fast | Very Subtle | 3 | 4 | Bright, minimal |

---

## 🐛 Troubleshooting

### Animations not showing
- Ensure `enableAnimations={true}`
- Check theme has animation config
- Verify `useNativeDriver: true`

### Performance issues
- Reduce particle count
- Disable wave animations
- Use `enableAnimations={false}` on low-end devices

### Animations too fast/slow
- Adjust duration in theme config
- Modify easing functions

---

## 📱 Demo Screen

Check out `AnimationDemoScreen.js` for a live showcase of all animation features!

---

## 🤝 Contributing

To add new animation types:

1. Add config to theme in `ThemeContext.js`
2. Implement in `AnimatedThemeWrapper.js` or `useThemeAnimations.js`
3. Update documentation
4. Add example to `AnimationDemoScreen.js`

---

## 📄 License

Part of the Aurora Calm Meditation App

---

**Made with ❤️ and ✨ animations**
