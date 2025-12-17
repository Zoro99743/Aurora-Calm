# Quick Start: Theme Animations 🚀

## 5-Minute Integration Guide

### Step 1: Wrap Your Screen (Easiest Method)

```javascript
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';

const MyScreen = () => {
  return (
    <AnimatedThemeWrapper>
      {/* Your existing content */}
    </AnimatedThemeWrapper>
  );
};
```

**That's it!** Your screen now has:
- ✅ Fade-in entrance
- ✅ Scale-in animation
- ✅ Slide-in effect
- ✅ Background waves
- ✅ Floating particles
- ✅ Shimmer overlay

All automatically adapted to the current theme!

---

### Step 2: Add Pulse to Buttons (Optional)

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const MyScreen = () => {
  const { pulseStyle } = useThemeAnimations({ enablePulse: true });
  
  return (
    <AnimatedThemeWrapper>
      <Animated.View style={pulseStyle}>
        <Button title="Click Me!" />
      </Animated.View>
    </AnimatedThemeWrapper>
  );
};
```

---

### Step 3: Customize (If Needed)

#### Disable Specific Animations

```javascript
<AnimatedThemeWrapper enableAnimations={false}>
  {/* No animations */}
</AnimatedThemeWrapper>
```

#### Use Only Entrance Animations

```javascript
const { entranceStyle } = useThemeAnimations({
  enableEntrance: true,
  enablePulse: false,
  autoStart: true
});

<Animated.View style={entranceStyle}>
  {/* Content */}
</Animated.View>
```

---

## Common Patterns

### Pattern 1: Full-Screen with Pulse Button

```javascript
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const MyScreen = () => {
  const { pulseStyle } = useThemeAnimations({ enablePulse: true });
  
  return (
    <AnimatedThemeWrapper>
      <View>
        <Text>My Content</Text>
        
        <Animated.View style={pulseStyle}>
          <Button title="Action Button" />
        </Animated.View>
      </View>
    </AnimatedThemeWrapper>
  );
};
```

### Pattern 2: Staggered List

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const MyList = ({ items }) => {
  const { createStaggeredEntrance } = useThemeAnimations();
  const itemAnims = createStaggeredEntrance(items, 100); // 100ms delay
  
  return (
    <View>
      {items.map((item, index) => (
        <Animated.View
          key={index}
          style={{
            opacity: itemAnims[index].opacity,
            transform: [{ translateY: itemAnims[index].translateY }]
          }}
        >
          <Text>{item.text}</Text>
        </Animated.View>
      ))}
    </View>
  );
};
```

### Pattern 3: Rotating Logo

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const Logo = () => {
  const { rotateStyle, startRotation } = useThemeAnimations();
  
  useEffect(() => {
    startRotation(10000); // 10 second rotation
  }, []);
  
  return (
    <Animated.View style={rotateStyle}>
      <Image source={require('./logo.png')} />
    </Animated.View>
  );
};
```

---

## What Each Theme Provides

| Theme | Entrance Speed | Pulse Intensity | Waves | Particles |
|-------|---------------|-----------------|-------|-----------|
| Aurora ✨ | Medium (1000ms) | Moderate (1.05x) | 3 | 5 |
| Ocean 🌊 | Fast (900ms) | Strong (1.08x) | 4 | 6 |
| Sunset 🌅 | Slow (1100ms) | Medium (1.06x) | 3 | 4 |
| Midnight 🌙 | Very Slow (1200ms) | Strong (1.07x) | 3 | 7 |
| Nature 🌿 | Medium (950ms) | Subtle (1.04x) | 4 | 5 |
| Light ☀️ | Very Fast (850ms) | Very Subtle (1.03x) | 3 | 4 |

---

## Troubleshooting

### Animations not showing?
```javascript
// Make sure enableAnimations is true
<AnimatedThemeWrapper enableAnimations={true}>
```

### Too many animations?
```javascript
// Use hook instead of wrapper for more control
const { entranceStyle } = useThemeAnimations({
  enableEntrance: true,
  enablePulse: false // Disable pulse
});
```

### Performance issues?
```javascript
// Disable on low-end devices
const isLowEnd = /* your detection logic */;
<AnimatedThemeWrapper enableAnimations={!isLowEnd}>
```

---

## Next Steps

1. ✅ Wrap your main screens with `AnimatedThemeWrapper`
2. ✅ Add pulse to important buttons
3. ✅ Use staggered entrance for lists
4. ✅ Test with different themes
5. 📖 Read full guide: `THEME_ANIMATIONS_GUIDE.md`

---

## Examples in the App

- **WelcomeScreen.js** - Full implementation example
- **AnimationDemoScreen.js** - Showcase of all features
- **SplashScreen.js** - Advanced animation patterns

---

**You're ready to go! 🎉**

For detailed documentation, see `THEME_ANIMATIONS_GUIDE.md`
