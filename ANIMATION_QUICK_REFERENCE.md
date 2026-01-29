# 🚀 Quick Reference: Enhanced Animations

## Theme Color Updates

### Aurora ✨
```javascript
background: ['#0d0221', '#1a0b3e', '#2d1654', '#4a1f6f', '#6b2d8f', '#8b3fa8']
primary: '#c084fc'
secondary: '#f093fb'
accent: '#60a5fa'
```

### Ocean 🌊
```javascript
background: ['#020617', '#0c1929', '#1a2f42', '#1e4d6b', '#2d6a8f', '#3b82a5']
primary: '#06b6d4'
secondary: '#0ea5e9'
accent: '#38bdf8'
```

### Sunset 🌅
```javascript
background: ['#0f0a06', '#1a0f0a', '#2d1810', '#4a2618', '#6b3820', '#8b4513']
primary: '#f97316'
secondary: '#fb923c'
accent: '#fdba74'
```

### Midnight 🌙
```javascript
background: ['#050014', '#0d0221', '#1a0b3e', '#2d1654', '#3e1f6b', '#5b21b6']
primary: '#8b5cf6'
secondary: '#a78bfa'
accent: '#c084fc'
```

### Nature 🌿
```javascript
background: ['#021807', '#052e16', '#0a1f0f', '#164d2f', '#1e6b3f', '#2d8f5f']
primary: '#10b981'
secondary: '#34d399'
accent: '#6ee7b7'
```

### Light ☀️
```javascript
background: ['#ffffff', '#fefce8', '#fef3c7', '#fde68a', '#fcd34d', '#fbbf24']
primary: '#f59e0b'
secondary: '#fbbf24'
accent: '#fcd34d'
```

---

## New Animation Properties

### Bounce
```javascript
bounce: {
  enabled: true,
  duration: 1800,    // milliseconds
  height: 15,        // pixels
}
```

### Glow
```javascript
glow: {
  enabled: true,
  duration: 2500,
  intensity: 0.6,    // 0-1
  colors: ['#c084fc', '#f093fb'],
}
```

### Float
```javascript
float: {
  enabled: true,
  duration: 3500,
  distance: 20,      // pixels
}
```

### Ripple
```javascript
ripple: {
  enabled: true,
  duration: 2000,
  maxScale: 3,       // multiplier
  colors: ['#c084fc40', '#f093fb30', '#60a5fa20'],
}
```

---

## Component Usage

### GlassCard
```javascript
// With animations (default)
<GlassCard>
  <Text>Content</Text>
</GlassCard>

// Without animations
<GlassCard animated={false}>
  <Text>Static content</Text>
</GlassCard>

// Different intensities
<GlassCard intensity="light">...</GlassCard>
<GlassCard intensity="medium">...</GlassCard>
<GlassCard intensity="strong">...</GlassCard>
```

### ProgressRing
```javascript
<ProgressRing
  progress={0.75}        // 0-1
  size={120}             // diameter
  strokeWidth={12}       // ring thickness
  color={theme.primary}  // ring color
  label="Progress"       // optional label
  animate={true}         // enable animations
/>
```

### AnimatedBadge
```javascript
<AnimatedBadge
  icon="🌟"
  name="Starter"
  description="Level 1"
  gradient={[theme.primary, theme.secondary]}
  size="small"  // 'small', 'medium', 'large'
  animate={true}
/>
```

### AnimatedThemeWrapper
```javascript
<AnimatedThemeWrapper enableAnimations={true}>
  <YourContent />
</AnimatedThemeWrapper>
```

---

## Animation Counts by Theme

| Theme | Particles | Waves | Best For |
|-------|-----------|-------|----------|
| Aurora | 8 | 4 | Balanced elegance |
| Ocean | **10** | **5** | Maximum energy |
| Sunset | 7 | 4 | Warm ambiance |
| Midnight | **12** | 4 | Magical atmosphere |
| Nature | 9 | **5** | Organic feel |
| Light | 6 | 4 | Clean brightness |

---

## Performance Tips

1. **Disable animations on low-end devices**:
```javascript
<GlassCard animated={Platform.OS === 'ios'}>
```

2. **Reduce particle count**:
```javascript
particles: {
  count: 5,  // instead of 12
}
```

3. **Disable specific effects**:
```javascript
float: {
  enabled: false,
}
```

---

## Testing Animations

1. **View the showcase screen**:
   - Navigate to `EnhancedAnimationShowcase`
   - Switch between themes
   - Observe all effects

2. **Check individual components**:
   - GlassCard float effect
   - ProgressRing glow
   - Badge shimmer

3. **Verify theme switching**:
   - Animations should restart
   - Colors should update
   - No memory leaks

---

## Common Issues

### Animations not showing
- Check `enableAnimations={true}`
- Verify theme has animation config
- Ensure `useNativeDriver: true`

### Performance lag
- Reduce particle count
- Disable float on cards
- Use `animated={false}` on some components

### Colors look wrong
- Clear cache and restart
- Check theme is properly loaded
- Verify gradient array has 6 colors

---

## File Locations

- **Themes**: `frontend/src/contexts/ThemeContext.js`
- **GlassCard**: `frontend/src/components/GlassCard.js`
- **ProgressRing**: `frontend/src/components/ProgressRing.js`
- **AnimatedBadge**: `frontend/src/components/AnimatedBadge.js`
- **Wrapper**: `frontend/src/components/AnimatedThemeWrapper.js`
- **Hooks**: `frontend/src/hooks/useThemeAnimations.js`

---

## Next Steps

1. Test all themes in the app
2. Adjust animation timings if needed
3. Add more custom animations
4. Create theme-specific components
5. Build more showcase screens

---

**Happy Animating!** ✨🎨🚀
