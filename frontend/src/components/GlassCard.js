import React, { useContext, useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';

// Enhanced glass morphism effect with theme-aware styling and animations
const GlassCard = ({ children, style, intensity = 'medium', animated = true }) => {
  const { theme } = useContext(ThemeContext);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      // Entrance animation
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();

      // Continuous float animation
      if (theme.animations?.float?.enabled) {
        Animated.loop(
          Animated.sequence([
            Animated.timing(floatAnim, {
              toValue: 1,
              duration: theme.animations.float.duration || 3000,
              useNativeDriver: true,
            }),
            Animated.timing(floatAnim, {
              toValue: 0,
              duration: theme.animations.float.duration || 3000,
              useNativeDriver: true,
            }),
          ])
        ).start();
      }
    } else {
      fadeAnim.setValue(1);
      scaleAnim.setValue(1);
    }
  }, [theme, animated]);

  const floatTranslate = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -(theme.animations?.float?.distance || 5) / 2],
  });

  const intensityStyles = {
    light: {
      backgroundColor: theme.glass,
      borderColor: theme.border,
      shadowOpacity: 0.1,
    },
    medium: {
      backgroundColor: theme.glass,
      borderColor: theme.border,
      shadowOpacity: 0.15,
    },
    strong: {
      backgroundColor: theme.glassDark || theme.glass,
      borderColor: theme.border,
      shadowOpacity: 0.2,
    },
  };

  return (
    <Animated.View style={[
      styles.glass,
      intensityStyles[intensity],
      { shadowColor: theme.shadow || '#000' },
      animated && {
        opacity: fadeAnim,
        transform: [
          { scale: scaleAnim },
          { translateY: floatTranslate },
        ],
      },
      style
    ]}>
      <View style={styles.inner}>{children}</View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  glass: {
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1.5,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 8,
  },
  inner: {
    padding: 20,
  },
});

export default GlassCard;
