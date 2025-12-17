import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const GradientBackground = ({ colors, children }) => (
  <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.bg}>
    <View style={styles.overlay}>{children}</View>
  </LinearGradient>
);

const styles = StyleSheet.create({
  bg: {
    flex: 1
  },
  overlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 24
  }
});

export default GradientBackground;

