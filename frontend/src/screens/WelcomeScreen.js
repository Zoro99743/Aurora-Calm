import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  ScrollView
} from 'react-native';
import { ThemeContext, themes } from '../contexts/ThemeContext';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import { AuthContext } from '../contexts/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';
import { useThemeAnimations } from '../hooks/useThemeAnimations';

const { width } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const { setTheme, theme } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  // Use theme animations hook for dynamic, theme-aware animations
  const {
    entranceStyle,
    pulseStyle,
    createStaggeredEntrance,
  } = useThemeAnimations({
    enableEntrance: true,
    enablePulse: true,
    autoStart: true,
  });

  useEffect(() => {
    if (user) {
      navigation.reset({ index: 0, routes: [{ name: 'Sessions' }] });
    }
  }, [user, navigation]);

  const ThemeCard = ({ themeObj, isSelected }) => {
    const [pressed, setPressed] = useState(false);

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        onPress={() => setTheme(themeObj)}
        style={[
          styles.themeCard,
          isSelected && styles.themeCardSelected,
          pressed && styles.themeCardPressed
        ]}
      >
        <LinearGradient
          colors={themeObj.background}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.themeGradient}
        >
          <View style={[
            styles.themeCardInner,
            { borderColor: themeObj.border }
          ]}>
            <Text style={[styles.themeEmoji, { color: themeObj.text }]}>
              {themeObj.displayName.split(' ')[0]}
            </Text>
            <Text style={[styles.themeName, { color: themeObj.text }]}>
              {themeObj.displayName.split(' ')[1]}
            </Text>
            {isSelected && (
              <View style={[styles.selectedBadge, { backgroundColor: themeObj.secondary }]}>
                <Text style={styles.selectedText}>✓</Text>
              </View>
            )}
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <GradientBackground colors={theme.background}>
      <AnimatedThemeWrapper enableAnimations={true}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.container,
              entranceStyle
            ]}
          >
            {/* Hero Section */}
            <View style={styles.hero}>
              <View style={styles.logoContainer}>
                <LinearGradient
                  colors={[theme.primary, theme.secondary, theme.accent]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.logoGradient}
                >
                  <Text style={styles.logoText}>🧘</Text>
                </LinearGradient>
              </View>

              <Text style={[styles.title, { color: theme.text }]}>
                Aurora Calm
              </Text>

              <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                Transform your mind, elevate your spirit
              </Text>

              <View style={styles.taglineContainer}>
                <View style={[styles.taglineDot, { backgroundColor: theme.secondary }]} />
                <Text style={[styles.tagline, { color: theme.muted }]}>
                  Premium meditation experience
                </Text>
              </View>
            </View>

            {/* Features Section */}
            <GlassCard style={styles.featuresCard}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                ✨ What Awaits You
              </Text>

              <View style={styles.featuresList}>
                {[
                  { icon: '🎵', text: 'Curated soundscapes' },
                  { icon: '🤖', text: 'AI meditation coach' },
                  { icon: '📊', text: 'Track your progress' },
                  { icon: '🎨', text: 'Beautiful themes' }
                ].map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <Text style={styles.featureIcon}>{feature.icon}</Text>
                    <Text style={[styles.featureText, { color: theme.textSecondary }]}>
                      {feature.text}
                    </Text>
                  </View>
                ))}
              </View>
            </GlassCard>

            {/* Theme Selection */}
            <GlassCard style={styles.themeSection}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                🎨 Choose Your Vibe
              </Text>

              <View style={styles.themeGrid}>
                {Object.values(themes).map((t) => (
                  <ThemeCard
                    key={t.name}
                    themeObj={t}
                    isSelected={theme.name === t.name}
                  />
                ))}
              </View>
            </GlassCard>

            {/* CTA Button with Theme-Aware Pulse */}
            <Animated.View style={pulseStyle}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={[styles.ctaButton]}
                onPress={() => navigation.navigate('Auth')}
              >
                <LinearGradient
                  colors={[theme.primary, theme.secondary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.ctaGradient}
                >
                  <Text style={[styles.ctaText, {
                    color: theme.name === 'light' ? '#1e1b4b' : '#ffffff'
                  }]}>
                    Begin Your Journey ✨
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>

            {/* Footer */}
            <Text style={[styles.footer, { color: theme.muted }]}>
              Join thousands finding peace daily
            </Text>
          </Animated.View>
        </ScrollView>
      </AnimatedThemeWrapper>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingTop: 60,
    paddingBottom: 40,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  logoText: {
    fontSize: 48,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  taglineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  taglineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  tagline: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  featuresCard: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  featuresList: {
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureIcon: {
    fontSize: 24,
  },
  featureText: {
    fontSize: 16,
    fontWeight: '500',
  },
  themeSection: {
    marginBottom: 32,
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  themeCard: {
    width: (width - 80) / 3,
    aspectRatio: 1,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  themeCardSelected: {
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  themeCardPressed: {
    transform: [{ scale: 0.95 }],
  },
  themeGradient: {
    flex: 1,
    padding: 2,
  },
  themeCardInner: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  themeEmoji: {
    fontSize: 28,
  },
  themeName: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  selectedBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '900',
  },
  ctaButton: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  ctaGradient: {
    paddingVertical: 20,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  ctaText: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1,
  },
  footer: {
    textAlign: 'center',
    fontSize: 13,
    marginTop: 24,
    fontWeight: '500',
  },
});

export default WelcomeScreen;
