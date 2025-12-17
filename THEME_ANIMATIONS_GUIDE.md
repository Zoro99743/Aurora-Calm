# Theme Animations Guide 🎨✨

## Overview

The meditation app now features **premium intro-like animations** for all themes! Each theme has its own unique animation configuration that creates a dynamic, immersive experience similar to the splash screen.

## Features

### 🎭 Animation Types

Each theme includes the following animation types:

1. **Entrance Animations**
   - Fade in
   - Scale in
   - Slide in
   - Staggered delays for multiple elements

2. **Continuous Animations**
   - Pulse effects
   - Shimmer effects
   - Wave animations
   - Floating particles

3. **Transition Animations**
   - Smooth theme switching
   - Custom easing functions

## Theme Animation Configurations

Each theme has unique animation settings:

### Aurora Theme ✨
- **Entrance**: Smooth and elegant (1000ms fade, 800ms scale)
- **Pulse**: Moderate (2000ms, 1.05x scale)
- **Waves**: 3 waves with purple/pink/blue gradient
- **Particles**: 5 floating particles

### Ocean Theme 🌊
- **Entrance**: Flowing (900ms fade, 700ms scale)
- **Pulse**: Gentle waves (2500ms, 1.08x scale)
- **Waves**: 4 waves with ocean colors
- **Particles**: 6 floating particles

### Sunset Theme 🌅
- **Entrance**: Warm glow (1100ms fade, 900ms scale)
- **Pulse**: Warm breathing (1800ms, 1.06x scale)
- **Waves**: 3 waves with sunset gradient
- **Particles**: 4 floating particles

### Midnight Theme 🌙
- **Entrance**: Mysterious (1200ms fade, 1000ms scale)
- **Pulse**: Deep breathing (2200ms, 1.07x scale)
- **Waves**: 3 waves with purple gradient
- **Particles**: 7 floating particles (most particles!)

### Nature Theme 🌿
- **Entrance**: Organic (950ms fade, 750ms scale)
- **Pulse**: Natural rhythm (2100ms, 1.04x scale)
- **Waves**: 4 waves with green gradient
- **Particles**: 5 floating particles

### Light Theme ☀️
- **Entrance**: Bright and quick (850ms fade, 650ms scale)
- **Pulse**: Subtle (1900ms, 1.03x scale)
- **Waves**: 3 waves with light purple gradient
- **Particles**: 4 floating particles

## Usage

### Method 1: Using AnimatedThemeWrapper Component

Wrap your screen content with the `AnimatedThemeWrapper` to automatically apply theme animations:

```javascript
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';

const MyScreen = () => {
  return (
    <AnimatedThemeWrapper>
      <View>
        {/* Your content here */}
      </View>
    </AnimatedThemeWrapper>
  );
};
```

**Props:**
- `enableAnimations` (boolean, default: true) - Enable/disable all animations

### Method 2: Using useThemeAnimations Hook

For more control, use the custom hook:

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const MyComponent = () => {
  const {
    fadeAnim,
    scaleAnim,
    slideAnim,
    pulseAnim,
    entranceStyle,
    pulseStyle,
    startPulse,
  } = useThemeAnimations({
    enableEntrance: true,
    enablePulse: true,
    autoStart: true,
  });

  return (
    <Animated.View style={entranceStyle}>
      <Animated.View style={pulseStyle}>
        {/* Your content */}
      </Animated.View>
    </Animated.View>
  );
};
```

**Hook Options:**
- `enableEntrance` (boolean) - Enable entrance animations
- `enablePulse` (boolean) - Enable pulse animation
- `enableShimmer` (boolean) - Enable shimmer effect
- `autoStart` (boolean) - Auto-start animations on mount

**Returned Values:**
- `fadeAnim`, `scaleAnim`, `slideAnim` - Individual animation values
- `pulseAnim`, `shimmerAnim`, `rotateAnim` - Effect animation values
- `entranceStyle` - Combined entrance animation style
- `pulseStyle` - Pulse animation style
- `rotateStyle` - Rotation animation style
- `startRotation()`, `startPulse()`, `startShimmer()` - Manual animation starters
- `createStaggeredEntrance(items, delay)` - Create staggered animations for lists

### Method 3: Using Wave Animations

```javascript
import { useWaveAnimations } from '../hooks/useThemeAnimations';

const MyComponent = () => {
  const waves = useWaveAnimations(); // Uses theme's wave count

  return (
    <View>
      {waves.map((wave, index) => (
        <Animated.View
          key={index}
          style={{
            backgroundColor: wave.color,
            transform: [{ scale: wave.scale }],
            opacity: wave.opacity,
          }}
        />
      ))}
    </View>
  );
};
```

### Method 4: Using Particle Animations

```javascript
import { useParticleAnimations } from '../hooks/useThemeAnimations';

const MyComponent = () => {
  const particles = useParticleAnimations(); // Uses theme's particle count

  return (
    <View>
      {particles.map((particle, index) => (
        <Animated.View
          key={index}
          style={{
            backgroundColor: particle.color,
            transform: [{ translateY: particle.translateY }],
            opacity: particle.opacity,
          }}
        />
      ))}
    </View>
  );
};
```

## Advanced Examples

### Staggered List Entrance

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const MyList = ({ items }) => {
  const { createStaggeredEntrance } = useThemeAnimations();
  const itemAnims = createStaggeredEntrance(items, 100); // 100ms delay between items

  return (
    <View>
      {items.map((item, index) => (
        <Animated.View
          key={index}
          style={{
            opacity: itemAnims[index].opacity,
            transform: [{ translateY: itemAnims[index].translateY }],
          }}
        >
          <Text>{item.text}</Text>
        </Animated.View>
      ))}
    </View>
  );
};
```

### Custom Button with Pulse

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const PulsingButton = ({ onPress, children }) => {
  const { pulseStyle, startPulse } = useThemeAnimations({
    enablePulse: true,
  });

  return (
    <Animated.View style={pulseStyle}>
      <TouchableOpacity onPress={onPress}>
        {children}
      </TouchableOpacity>
    </Animated.View>
  );
};
```

### Rotating Logo

```javascript
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const RotatingLogo = () => {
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

## Customizing Theme Animations

To customize animations for a specific theme, edit `frontend/src/contexts/ThemeContext.js`:

```javascript
aurora: {
  // ... theme colors
  animations: {
    entrance: {
      fadeInDuration: 1000,    // Fade in duration
      scaleInDuration: 800,    // Scale in duration
      slideInDuration: 600,    // Slide in duration
      staggerDelay: 100,       // Delay between staggered items
    },
    transition: {
      duration: 600,           // Theme transition duration
      easing: 'ease-in-out',   // Easing function
    },
    pulse: {
      enabled: true,           // Enable pulse animation
      duration: 2000,          // Full pulse cycle duration
      scale: 1.05,            // Maximum scale
    },
    shimmer: {
      enabled: true,           // Enable shimmer effect
      duration: 3000,          // Shimmer animation duration
      opacity: 0.3,           // Shimmer opacity
    },
    wave: {
      enabled: true,           // Enable wave animations
      count: 3,               // Number of waves
      duration: 4000,         // Wave animation duration
      colors: ['#color1', '#color2', '#color3'], // Wave colors
    },
    particles: {
      enabled: true,           // Enable particle animations
      count: 5,               // Number of particles
      colors: ['#color1', '#color2', '#color3'], // Particle colors
    }
  }
}
```

## Performance Tips

1. **Disable animations on low-end devices:**
   ```javascript
   <AnimatedThemeWrapper enableAnimations={!isLowEndDevice}>
   ```

2. **Use `useNativeDriver: true`** - Already implemented for all animations

3. **Limit particle count** on complex screens

4. **Disable waves** if you have many other animations:
   ```javascript
   // In ThemeContext.js
   wave: {
     enabled: false,
   }
   ```

## Best Practices

1. ✅ Use `AnimatedThemeWrapper` for full-screen animations
2. ✅ Use `useThemeAnimations` for component-level control
3. ✅ Combine entrance animations with pulse for buttons
4. ✅ Use staggered entrances for lists
5. ❌ Don't nest multiple `AnimatedThemeWrapper` components
6. ❌ Don't create too many particle animations simultaneously

## Examples in the App

Check out these screens for animation examples:

- **WelcomeScreen.js** - Entrance animations with pulse on CTA button
- **SplashScreen.js** - Full intro animation showcase
- **SessionsScreen.js** - Can be enhanced with staggered list entrance

## Troubleshooting

### Animations not playing
- Check that `enableAnimations` is true
- Verify theme has animation configuration
- Ensure `useNativeDriver: true` is set

### Performance issues
- Reduce particle count
- Disable wave animations
- Use fewer simultaneous animations

### Animations too fast/slow
- Adjust duration values in theme configuration
- Modify easing functions

## Future Enhancements

Potential additions:
- [ ] Gesture-based animations
- [ ] Sound effects for theme changes
- [ ] Custom animation presets
- [ ] Animation speed settings in user preferences
- [ ] More easing options

---

**Enjoy your premium animated meditation experience! 🧘‍♀️✨**
