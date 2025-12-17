import React, { createContext, useMemo, useState, useEffect } from 'react';
import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Premium, rich theme system with vibrant gradients and sophisticated aesthetics
// Enhanced with animation configurations for dynamic, intro-like experiences
export const themes = {
  aurora: {
    name: 'aurora',
    displayName: '✨ Aurora',
    background: ['#0d0221', '#1a0b3e', '#2d1654', '#4a1f6f', '#6b2d8f', '#8b3fa8'],
    glass: 'rgba(255,255,255,0.18)',
    glassDark: 'rgba(0,0,0,0.25)',
    border: 'rgba(255,255,255,0.35)',
    text: '#ffffff',
    textSecondary: '#e0d4f7',
    primary: '#c084fc',
    secondary: '#f093fb',
    accent: '#60a5fa',
    muted: '#d8b4fe',
    success: '#a78bfa',
    shadow: '#7c3aed',
    // Enhanced Animation properties
    animations: {
      entrance: {
        fadeInDuration: 1200,
        scaleInDuration: 900,
        slideInDuration: 700,
        staggerDelay: 120,
      },
      transition: {
        duration: 650,
        easing: 'ease-in-out',
      },
      pulse: {
        enabled: true,
        duration: 2200,
        scale: 1.06,
      },
      shimmer: {
        enabled: true,
        duration: 3200,
        opacity: 0.35,
      },
      wave: {
        enabled: true,
        count: 4,
        duration: 4500,
        colors: ['#c084fc', '#f093fb', '#60a5fa', '#a78bfa'],
      },
      particles: {
        enabled: true,
        count: 8,
        colors: ['#c084fc', '#f093fb', '#60a5fa', '#a78bfa'],
      },
      bounce: {
        enabled: true,
        duration: 1800,
        height: 15,
      },
      glow: {
        enabled: true,
        duration: 2500,
        intensity: 0.6,
        colors: ['#c084fc', '#f093fb'],
      },
      float: {
        enabled: true,
        duration: 3500,
        distance: 20,
      },
      ripple: {
        enabled: true,
        duration: 2000,
        maxScale: 3,
        colors: ['#c084fc40', '#f093fb30', '#60a5fa20'],
      }
    }
  },
  ocean: {
    name: 'ocean',
    displayName: '🌊 Ocean',
    background: ['#020617', '#0c1929', '#1a2f42', '#1e4d6b', '#2d6a8f', '#3b82a5'],
    glass: 'rgba(255,255,255,0.16)',
    glassDark: 'rgba(0,0,0,0.3)',
    border: 'rgba(100,200,255,0.4)',
    text: '#ffffff',
    textSecondary: '#bfdbfe',
    primary: '#06b6d4',
    secondary: '#0ea5e9',
    accent: '#38bdf8',
    muted: '#7dd3fc',
    success: '#00acc1',
    shadow: '#0369a1',
    animations: {
      entrance: {
        fadeInDuration: 1000,
        scaleInDuration: 800,
        slideInDuration: 600,
        staggerDelay: 140,
      },
      transition: {
        duration: 750,
        easing: 'ease-in-out',
      },
      pulse: {
        enabled: true,
        duration: 2600,
        scale: 1.08,
      },
      shimmer: {
        enabled: true,
        duration: 3800,
        opacity: 0.3,
      },
      wave: {
        enabled: true,
        count: 5,
        duration: 3800,
        colors: ['#06b6d4', '#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd'],
      },
      particles: {
        enabled: true,
        count: 10,
        colors: ['#06b6d4', '#0ea5e9', '#38bdf8', '#7dd3fc'],
      },
      bounce: {
        enabled: true,
        duration: 2000,
        height: 18,
      },
      glow: {
        enabled: true,
        duration: 2800,
        intensity: 0.7,
        colors: ['#06b6d4', '#0ea5e9'],
      },
      float: {
        enabled: true,
        duration: 4000,
        distance: 25,
      },
      ripple: {
        enabled: true,
        duration: 2200,
        maxScale: 3.5,
        colors: ['#06b6d440', '#0ea5e930', '#38bdf820'],
      }
    }
  },
  sunset: {
    name: 'sunset',
    displayName: '🌅 Sunset',
    background: ['#0f0a06', '#1a0f0a', '#2d1810', '#4a2618', '#6b3820', '#8b4513'],
    glass: 'rgba(255,255,255,0.17)',
    glassDark: 'rgba(0,0,0,0.35)',
    border: 'rgba(255,150,100,0.45)',
    text: '#ffffff',
    textSecondary: '#fed7aa',
    primary: '#f97316',
    secondary: '#fb923c',
    accent: '#fdba74',
    muted: '#fcd34d',
    success: '#ff7f50',
    shadow: '#c2410c',
    animations: {
      entrance: {
        fadeInDuration: 1300,
        scaleInDuration: 1000,
        slideInDuration: 800,
        staggerDelay: 100,
      },
      transition: {
        duration: 700,
        easing: 'ease-in-out',
      },
      pulse: {
        enabled: true,
        duration: 2000,
        scale: 1.07,
      },
      shimmer: {
        enabled: true,
        duration: 3000,
        opacity: 0.4,
      },
      wave: {
        enabled: true,
        count: 4,
        duration: 4500,
        colors: ['#f97316', '#fb923c', '#fdba74', '#fcd34d'],
      },
      particles: {
        enabled: true,
        count: 7,
        colors: ['#f97316', '#fb923c', '#fdba74'],
      },
      bounce: {
        enabled: true,
        duration: 1700,
        height: 12,
      },
      glow: {
        enabled: true,
        duration: 2300,
        intensity: 0.8,
        colors: ['#f97316', '#fb923c'],
      },
      float: {
        enabled: true,
        duration: 3200,
        distance: 18,
      },
      ripple: {
        enabled: true,
        duration: 1900,
        maxScale: 2.8,
        colors: ['#f9731640', '#fb923c30', '#fdba7420'],
      }
    }
  },
  midnight: {
    name: 'midnight',
    displayName: '🌙 Midnight',
    background: ['#050014', '#0d0221', '#1a0b3e', '#2d1654', '#3e1f6b', '#5b21b6'],
    glass: 'rgba(255,255,255,0.14)',
    glassDark: 'rgba(0,0,0,0.4)',
    border: 'rgba(168,85,247,0.4)',
    text: '#ffffff',
    textSecondary: '#e9d5ff',
    primary: '#8b5cf6',
    secondary: '#a78bfa',
    accent: '#c084fc',
    muted: '#e9d5ff',
    success: '#9333ea',
    shadow: '#6b21a8',
    animations: {
      entrance: {
        fadeInDuration: 1400,
        scaleInDuration: 1100,
        slideInDuration: 900,
        staggerDelay: 90,
      },
      transition: {
        duration: 850,
        easing: 'ease-in-out',
      },
      pulse: {
        enabled: true,
        duration: 2400,
        scale: 1.08,
      },
      shimmer: {
        enabled: true,
        duration: 3500,
        opacity: 0.25,
      },
      wave: {
        enabled: true,
        count: 4,
        duration: 5000,
        colors: ['#8b5cf6', '#a78bfa', '#c084fc', '#e9d5ff'],
      },
      particles: {
        enabled: true,
        count: 12,
        colors: ['#8b5cf6', '#a78bfa', '#c084fc', '#e9d5ff'],
      },
      bounce: {
        enabled: true,
        duration: 2100,
        height: 20,
      },
      glow: {
        enabled: true,
        duration: 2700,
        intensity: 0.75,
        colors: ['#8b5cf6', '#a78bfa'],
      },
      float: {
        enabled: true,
        duration: 4200,
        distance: 22,
      },
      ripple: {
        enabled: true,
        duration: 2300,
        maxScale: 3.2,
        colors: ['#8b5cf640', '#a78bfa30', '#c084fc20'],
      }
    }
  },
  nature: {
    name: 'nature',
    displayName: '🌿 Nature',
    background: ['#021807', '#052e16', '#0a1f0f', '#164d2f', '#1e6b3f', '#2d8f5f'],
    glass: 'rgba(255,255,255,0.17)',
    glassDark: 'rgba(0,0,0,0.3)',
    border: 'rgba(134,239,172,0.4)',
    text: '#ffffff',
    textSecondary: '#d1fae5',
    primary: '#10b981',
    secondary: '#34d399',
    accent: '#6ee7b7',
    muted: '#a7f3d0',
    success: '#059669',
    shadow: '#065f46',
    animations: {
      entrance: {
        fadeInDuration: 1100,
        scaleInDuration: 850,
        slideInDuration: 650,
        staggerDelay: 130,
      },
      transition: {
        duration: 600,
        easing: 'ease-in-out',
      },
      pulse: {
        enabled: true,
        duration: 2300,
        scale: 1.05,
      },
      shimmer: {
        enabled: true,
        duration: 3200,
        opacity: 0.32,
      },
      wave: {
        enabled: true,
        count: 5,
        duration: 4200,
        colors: ['#10b981', '#34d399', '#6ee7b7', '#a7f3d0', '#d1fae5'],
      },
      particles: {
        enabled: true,
        count: 9,
        colors: ['#10b981', '#34d399', '#6ee7b7', '#a7f3d0'],
      },
      bounce: {
        enabled: true,
        duration: 1900,
        height: 14,
      },
      glow: {
        enabled: true,
        duration: 2600,
        intensity: 0.65,
        colors: ['#10b981', '#34d399'],
      },
      float: {
        enabled: true,
        duration: 3800,
        distance: 16,
      },
      ripple: {
        enabled: true,
        duration: 2100,
        maxScale: 3,
        colors: ['#10b98140', '#34d39930', '#6ee7b720'],
      }
    }
  },
  light: {
    name: 'light',
    displayName: '☀️ Light',
    background: ['#ffffff', '#fefce8', '#fef3c7', '#fde68a', '#fcd34d', '#fbbf24'],
    glass: 'rgba(255,255,255,0.85)',
    glassDark: 'rgba(0,0,0,0.08)',
    border: 'rgba(251,191,36,0.3)',
    text: '#1e293b',
    textSecondary: '#475569',
    primary: '#f59e0b',
    secondary: '#fbbf24',
    accent: '#fcd34d',
    muted: '#fde68a',
    success: '#eab308',
    shadow: '#fef3c7',
    animations: {
      entrance: {
        fadeInDuration: 900,
        scaleInDuration: 700,
        slideInDuration: 500,
        staggerDelay: 110,
      },
      transition: {
        duration: 550,
        easing: 'ease-in-out',
      },
      pulse: {
        enabled: true,
        duration: 2000,
        scale: 1.04,
      },
      shimmer: {
        enabled: true,
        duration: 2800,
        opacity: 0.2,
      },
      wave: {
        enabled: true,
        count: 4,
        duration: 3900,
        colors: ['#f59e0b', '#fbbf24', '#fcd34d', '#fde68a'],
      },
      particles: {
        enabled: true,
        count: 6,
        colors: ['#f59e0b', '#fbbf24', '#fcd34d'],
      },
      bounce: {
        enabled: true,
        duration: 1600,
        height: 10,
      },
      glow: {
        enabled: true,
        duration: 2200,
        intensity: 0.5,
        colors: ['#f59e0b', '#fbbf24'],
      },
      float: {
        enabled: true,
        duration: 3000,
        distance: 12,
      },
      ripple: {
        enabled: true,
        duration: 1800,
        maxScale: 2.5,
        colors: ['#f59e0b40', '#fbbf2430', '#fcd34d20'],
      }
    }
  }
};

export const ThemeContext = createContext({
  theme: themes.aurora,
  setTheme: () => { },
  navTheme: DarkTheme
});

const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(themes.aurora);

  // Load saved theme on mount
  useEffect(() => {
    loadSavedTheme();
  }, []);

  const loadSavedTheme = async () => {
    try {
      const savedThemeName = await AsyncStorage.getItem('selectedTheme');
      if (savedThemeName && themes[savedThemeName]) {
        setThemeState(themes[savedThemeName]);
      }
    } catch (error) {
      console.log('Error loading theme:', error);
    }
  };

  const setTheme = async (newTheme) => {
    try {
      setThemeState(newTheme);
      await AsyncStorage.setItem('selectedTheme', newTheme.name);
    } catch (error) {
      console.log('Error saving theme:', error);
    }
  };

  const navTheme = useMemo(() => {
    const base = theme.name === 'light' ? DefaultTheme : DarkTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        background: theme.background[0],
        primary: theme.primary,
        text: theme.text,
        card: theme.glass,
        border: theme.border
      }
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, navTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;


