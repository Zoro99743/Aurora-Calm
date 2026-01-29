# 📱 UI/UX Visual Guide

## Screen Layouts

### 1. SessionPlayerScreen

```
┌─────────────────────────────────────┐
│  ← Back                             │
│                                     │
│  Morning Meditation                 │
│  Start your day with calm and focus │
│  [10 min session]                   │
│                                     │
│         ┌─────────────┐            │
│         │             │            │
│         │     🧘‍♀️     │  ← Breathing
│         │   (pulses)  │     Circle
│         │             │            │
│         └─────────────┘            │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Time Remaining               │ │
│  │       8:45                    │ │
│  │  ━━━━━━━━━━━━━━━━━━━━━━━━━  │ │ ← Progress
│  │  1:15              10:00      │ │    Bar
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │         ⏸ Pause               │ │ ← Play/Pause
│  └───────────────────────────────┘ │
│                                     │
│     Breathe in... and out...       │
│                                     │
└─────────────────────────────────────┘
```

**Key Features:**
- Breathing circle scales from 1.0 to 1.2 and back (3 seconds each)
- Progress bar fills smoothly as time progresses
- Timer shows remaining time in mm:ss format
- Pause button toggles to Play when paused
- Breathing guide text appears when playing

---

### 2. DashboardScreen

```
┌─────────────────────────────────────┐
│  Welcome back,                      │
│  John Doe              📊  Logout   │
│                                     │
│         ┌─────────────┐            │
│         │             │            │
│         │     🥇      │  ← Animated
│         │   (glow)    │     Avatar
│         │             │            │
│         └─────────────┘            │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  CURRENT RANK                 │ │
│  │  🥇 Gold                      │ │
│  │  20 sessions in 60 days       │ │
│  │                               │ │
│  │  Progress to Platinum         │ │
│  │  ━━━━━━━━━━━━━━━━━━━━━━  60% │ │
│  │  18 / 30 sessions             │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌─────┐  ┌─────┐  ┌─────┐        │
│  │ 25  │  │  3  │  │  2  │        │
│  │Total│  │Today│  │Badge│        │
│  └─────┘  └─────┘  └─────┘        │
│                                     │
│  🏆 Earned Badges                  │
│  ┌───────────────────────────────┐ │
│  │ 🥇 Gold                       │ │
│  │ 20 sessions in 60 days        │ │
│  │                  [Share 📤]   │ │
│  └───────────────────────────────┘ │
│                                     │
│  📜 Recent Sessions                │
│  ┌───────────────────────────────┐ │
│  │ Morning Meditation            │ │
│  │ Dec 12, 2025 • 10 min     📤  │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │    Start New Session          │ │ ← Primary
│  └───────────────────────────────┘ │    Button
│                                     │
│  ┌───────────────────────────────┐ │
│  │    Chat with Guide            │ │ ← Secondary
│  └───────────────────────────────┘ │    Button
│                                     │
└─────────────────────────────────────┘
```

**Key Features:**
- Avatar with gradient background matching current rank
- Rank card with icon, name, and description
- Progress bar showing advancement to next rank
- Stats grid with 3 cards (total, today, badges)
- Earned badges section with share buttons
- Recent sessions list (last 10)
- Action buttons for navigation

---

### 3. SessionsScreen (Updated)

```
┌─────────────────────────────────────┐
│  Hello, John Doe                    │
│  Pick a session         📊  Logout  │ ← Dashboard
│                                     │    Button
│  ┌───────────────────────────────┐ │
│  │  Morning Meditation           │ │
│  │  Start your day with calm     │ │
│  │  10 min          Calm         │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Evening Relaxation           │ │
│  │  Unwind after a long day      │ │
│  │  15 min          Peaceful     │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Deep Sleep                   │ │
│  │  Prepare for restful sleep    │ │
│  │  20 min          Sleep        │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Need guidance? Chat          │ │
│  └───────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

**Key Features:**
- Dashboard button (📊) in header
- Session cards with title, description, duration, theme
- Tap card to navigate to player
- Chat button at bottom

---

## Color Schemes

### Rank Colors

**Beginner**
```
Primary: #9CA3AF
Gradient: #6B7280 → #9CA3AF
Icon: 🌱
```

**Silver**
```
Primary: #C0C0C0
Gradient: #B4B4B4 → #E8E8E8
Icon: 🥈
```

**Gold**
```
Primary: #FFD700
Gradient: #FFA500 → #FFD700
Icon: 🥇
```

**Platinum**
```
Primary: #E5E4E2
Gradient: #B9F2FF → #E5E4E2
Icon: 💎
```

---

## Animation Timings

### SessionPlayerScreen

**Breathing Circle**
- Scale: 1.0 → 1.2 (3000ms)
- Scale: 1.2 → 1.0 (3000ms)
- Loop: Infinite
- Easing: Default

**Progress Bar**
- Width: 0% → 100%
- Duration: Follows audio position
- Update: Every 100ms
- Easing: Linear

**Fade In**
- Opacity: 0 → 1
- Duration: 800ms
- Easing: Default

### DashboardScreen

**Avatar Scale**
- Scale: 0.8 → 1.0
- Duration: Spring animation
- Friction: 8
- Tension: 40

**Slide Up**
- TranslateY: 50 → 0
- Duration: 600ms
- Easing: Default

**Fade In**
- Opacity: 0 → 1
- Duration: 800ms
- Easing: Default

### AnimatedBadge

**Rotation**
- Rotate: 0° → 360°
- Duration: 800ms
- Once on mount

**Shimmer**
- Opacity: 0.3 → 1.0 (2000ms)
- Opacity: 1.0 → 0.3 (2000ms)
- Loop: Infinite

**Scale**
- Scale: 0 → 1
- Spring animation
- Friction: 8
- Tension: 40

---

## Typography

### Headings
```
Screen Title: 28px, Bold (700)
Section Title: 20px, Bold (700)
Card Title: 18px, Semi-Bold (600)
```

### Body Text
```
Description: 16px, Regular (400)
Label: 14px, Regular (400)
Small Text: 12px, Regular (400)
```

### Special
```
Timer: 48px, Bold (700), Tabular Numbers
Percentage: 28px, Bold (700), Tabular Numbers
Rank Name: 32px, Bold (700)
```

---

## Spacing

### Padding
```
Screen: 20px
Card: 16px
Button: 16px vertical, 24px horizontal
```

### Margins
```
Between Sections: 24px
Between Cards: 12px
Between Elements: 8px
```

### Border Radius
```
Cards: 16px
Buttons: 16px
Badges: 100px (circle)
Progress Bar: 4px
```

---

## Shadows

### Cards
```
shadowColor: #000
shadowOffset: { width: 0, height: 4 }
shadowOpacity: 0.3
shadowRadius: 8
elevation: 8 (Android)
```

### Buttons
```
shadowColor: #000
shadowOffset: { width: 0, height: 4 }
shadowOpacity: 0.3
shadowRadius: 8
elevation: 8 (Android)
```

---

## Interactive States

### Buttons

**Normal**
- Background: theme.secondary
- Text: #fff
- Shadow: Present

**Pressed**
- Opacity: 0.8
- Scale: 0.98 (optional)

**Disabled**
- Opacity: 0.5
- No interaction

### Cards

**Normal**
- Background: Glass effect
- Border: Subtle

**Pressed**
- Opacity: 0.9
- Scale: 0.99 (optional)

---

## Glassmorphism Effect

```
Background: rgba(255, 255, 255, 0.1)
Backdrop Filter: Blur (if supported)
Border: 1px solid rgba(255, 255, 255, 0.2)
Border Radius: 16px
```

---

## Responsive Behavior

### Small Screens (< 375px)
- Reduce padding to 16px
- Smaller font sizes
- Stack stats grid vertically

### Medium Screens (375px - 768px)
- Default layout
- 3-column stats grid

### Large Screens (> 768px)
- Max width: 600px
- Center content
- Larger spacing

---

## Accessibility

### Color Contrast
- Text on dark backgrounds: White or light colors
- Text on light backgrounds: Dark colors
- Minimum contrast ratio: 4.5:1

### Touch Targets
- Minimum size: 44x44 points
- Adequate spacing between targets

### Text
- Scalable fonts
- Clear hierarchy
- Readable line height (1.5x)

---

## Loading States

### Initial Load
```
┌─────────────────────────────────────┐
│                                     │
│                                     │
│         Loading...                  │
│                                     │
│                                     │
└─────────────────────────────────────┘
```

### Pull to Refresh
- Standard iOS/Android pull-to-refresh
- Color: theme.secondary

### Audio Loading
- Spinner in play button
- Disabled state

---

## Error States

### Audio Error
```
┌─────────────────────────────────────┐
│                                     │
│  Error loading audio:               │
│  [Error message]                    │
│                                     │
│  ┌───────────────────────────────┐ │
│  │         Go Back               │ │
│  └───────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

### Empty States
```
┌─────────────────────────────────────┐
│  No sessions completed yet.         │
│  Start your meditation journey!     │
└─────────────────────────────────────┘
```

---

## Transitions

### Screen Transitions
- Type: Stack navigation default
- Duration: ~300ms
- Easing: Ease-in-out

### Component Transitions
- Fade: 800ms
- Slide: 600ms
- Scale: Spring animation

---

## Icons

### Emoji Icons
```
Beginner: 🌱
Silver: 🥈
Gold: 🥇
Platinum: 💎
Dashboard: 📊
Share: 📤
Trophy: 🏆
Scroll: 📜
Meditation: 🧘‍♀️
```

### Button Icons
```
Play: ▶
Pause: ⏸
Back: ←
```

---

This visual guide ensures:
- ✅ Consistent spacing
- ✅ Harmonious colors
- ✅ Smooth animations
- ✅ Clear hierarchy
- ✅ Premium feel
- ✅ Accessibility
