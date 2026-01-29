import React, { useContext, useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  Dimensions
} from 'react-native';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import AnimatedThemeWrapper from '../components/AnimatedThemeWrapper';
import { ThemeContext } from '../contexts/ThemeContext';
import { AuthContext } from '../contexts/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const AuthScreen = ({ navigation }) => {
  const { theme } = useContext(ThemeContext);
  const { login, signup, user } = useContext(AuthContext);
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(1)).current;
  const buttonPulse = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (user) {
      navigation.reset({ index: 0, routes: [{ name: 'Sessions' }] });
    }
  }, [user, navigation]);

  useEffect(() => {
    // Entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Logo rotation animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(logoRotate, {
          toValue: 1,
          duration: 20000,
          useNativeDriver: true,
        }),
        Animated.timing(logoRotate, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Logo pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(logoScale, {
          toValue: 1.1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Button pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(buttonPulse, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(buttonPulse, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Floating animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -10,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const submit = async () => {
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
        navigation.reset({ index: 0, routes: [{ name: 'Sessions' }] });
      } else {
        await signup(form);
        navigation.reset({ index: 0, routes: [{ name: 'Sessions' }] });
      }
    } catch (err) {
      Alert.alert('Auth error', err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const spin = logoRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <GradientBackground colors={theme.background}>
      <AnimatedThemeWrapper>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.container}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Animated.View
              style={[
                styles.content,
                {
                  opacity: fadeAnim,
                  transform: [
                    { translateY: slideAnim },
                    { scale: scaleAnim }
                  ]
                }
              ]}
            >
              {/* Animated Logo */}
              <Animated.View
                style={[
                  styles.logoContainer,
                  {
                    transform: [
                      { translateY: floatAnim },
                      { rotate: spin },
                      { scale: logoScale }
                    ]
                  }
                ]}
              >
                <LinearGradient
                  colors={[theme.primary, theme.secondary, theme.accent]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.logoGradient}
                >
                  <Text style={styles.logoText}>🧘</Text>
                </LinearGradient>

                {/* Glow effect */}
                <View style={[styles.logoGlow, { backgroundColor: theme.primary }]} />
              </Animated.View>

              {/* Title Section - Centered */}
              <View style={styles.titleContainer}>
                <Text style={[styles.title, { color: theme.text }]}>
                  {mode === 'login' ? 'Welcome Back' : 'Join Aurora Calm'}
                </Text>
                <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                  {mode === 'login'
                    ? 'Continue your meditation journey'
                    : 'Start your path to inner peace'}
                </Text>
              </View>

              {/* Form Card - Centered */}
              <GlassCard style={styles.formCard} intensity="medium" animated={false}>
                {mode === 'signup' && (
                  <Animated.View style={styles.inputWrapper}>
                    <Text style={[styles.label, { color: theme.textSecondary }]}>
                      Full Name
                    </Text>
                    <View style={[
                      styles.inputContainer,
                      focusedField === 'name' && styles.inputContainerFocused,
                      {
                        borderColor: focusedField === 'name' ? theme.primary : theme.border,
                        backgroundColor: theme.glassDark || 'rgba(0,0,0,0.1)'
                      }
                    ]}>
                      <Text style={styles.inputIcon}>👤</Text>
                      <TextInput
                        placeholder="Enter your name"
                        placeholderTextColor={theme.muted}
                        style={[styles.input, { color: theme.text }]}
                        value={form.name}
                        onChangeText={(text) => setForm((f) => ({ ...f, name: text }))}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                      />
                    </View>
                  </Animated.View>
                )}

                <View style={styles.inputWrapper}>
                  <Text style={[styles.label, { color: theme.textSecondary }]}>
                    Email Address
                  </Text>
                  <View style={[
                    styles.inputContainer,
                    focusedField === 'email' && styles.inputContainerFocused,
                    {
                      borderColor: focusedField === 'email' ? theme.primary : theme.border,
                      backgroundColor: theme.glassDark || 'rgba(0,0,0,0.1)'
                    }
                  ]}>
                    <Text style={styles.inputIcon}>📧</Text>
                    <TextInput
                      placeholder="your@email.com"
                      placeholderTextColor={theme.muted}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      style={[styles.input, { color: theme.text }]}
                      value={form.email}
                      onChangeText={(text) => setForm((f) => ({ ...f, email: text }))}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                    />
                  </View>
                </View>

                <View style={styles.inputWrapper}>
                  <Text style={[styles.label, { color: theme.textSecondary }]}>
                    Password
                  </Text>
                  <View style={[
                    styles.inputContainer,
                    focusedField === 'password' && styles.inputContainerFocused,
                    {
                      borderColor: focusedField === 'password' ? theme.primary : theme.border,
                      backgroundColor: theme.glassDark || 'rgba(0,0,0,0.1)'
                    }
                  ]}>
                    <Text style={styles.inputIcon}>🔒</Text>
                    <TextInput
                      placeholder="Enter your password"
                      placeholderTextColor={theme.muted}
                      secureTextEntry={!showPassword}
                      style={[styles.input, { color: theme.text }]}
                      value={form.password}
                      onChangeText={(text) => setForm((f) => ({ ...f, password: text }))}
                      onFocus={() => setFocusedField('password')}
                      onBlur={() => setFocusedField(null)}
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword(!showPassword)}
                      style={styles.eyeButton}
                    >
                      <Text style={styles.eyeIcon}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Submit Button with Pulse Animation */}
                <Animated.View style={{ transform: [{ scale: buttonPulse }] }}>
                  <TouchableOpacity
                    disabled={loading}
                    activeOpacity={0.9}
                    style={styles.button}
                    onPress={submit}
                  >
                    <LinearGradient
                      colors={[theme.primary, theme.secondary, theme.accent]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.buttonGradient}
                    >
                      <Text style={[styles.buttonText, {
                        color: theme.name === 'light' ? '#1e1b4b' : '#ffffff'
                      }]}>
                        {loading ? '⏳ Please wait...' : mode === 'login' ? '🚀 Login Now' : '✨ Create Account'}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </Animated.View>

                {/* Switch Mode Button */}
                <TouchableOpacity
                  onPress={() => setMode(mode === 'login' ? 'signup' : 'login')}
                  style={styles.switchButton}
                >
                  <Text style={[styles.switchText, { color: theme.textSecondary }]}>
                    {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                    <Text style={[styles.switchLink, { color: theme.primary }]}>
                      {mode === 'login' ? 'Sign up' : 'Login'}
                    </Text>
                  </Text>
                </TouchableOpacity>
              </GlassCard>

              {/* Back Button */}
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={styles.backButton}
              >
                <LinearGradient
                  colors={[theme.glassDark || 'rgba(0,0,0,0.2)', theme.glass]}
                  style={styles.backGradient}
                >
                  <Text style={[styles.backText, { color: theme.text }]}>
                    ← Back to Themes
                  </Text>
                </LinearGradient>
              </TouchableOpacity>

              {/* Decorative Elements */}
              <View style={styles.decorativeContainer}>
                <View style={[styles.decorativeDot, { backgroundColor: theme.primary }]} />
                <View style={[styles.decorativeDot, { backgroundColor: theme.secondary }]} />
                <View style={[styles.decorativeDot, { backgroundColor: theme.accent }]} />
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </AnimatedThemeWrapper>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 40,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    marginBottom: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoGradient: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.4,
    shadowRadius: 25,
    elevation: 15,
  },
  logoText: {
    fontSize: 56,
  },
  logoGlow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    opacity: 0.2,
    zIndex: -1,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 35,
    width: '100%',
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    marginBottom: 12,
    letterSpacing: 1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
    fontWeight: '500',
  },
  formCard: {
    width: '100%',
    maxWidth: 400,
    marginBottom: 25,
  },
  inputWrapper: {
    marginBottom: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
    marginLeft: 4,
    textAlign: 'left',
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  inputContainerFocused: {
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  inputIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 17,
    fontWeight: '500',
    paddingVertical: 14,
  },
  eyeButton: {
    padding: 8,
  },
  eyeIcon: {
    fontSize: 22,
  },
  button: {
    borderRadius: 18,
    overflow: 'hidden',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 12,
  },
  buttonGradient: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 1,
  },
  switchButton: {
    marginTop: 24,
    alignItems: 'center',
    paddingVertical: 8,
  },
  switchText: {
    fontSize: 16,
    textAlign: 'center',
  },
  switchLink: {
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
  backButton: {
    marginTop: 10,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  backGradient: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    alignItems: 'center',
  },
  backText: {
    fontSize: 16,
    fontWeight: '700',
  },
  decorativeContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 30,
    alignItems: 'center',
  },
  decorativeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.6,
  },
});

export default AuthScreen;
