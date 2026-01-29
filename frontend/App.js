import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import SplashScreen from './src/screens/SplashScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import AuthScreen from './src/screens/AuthScreen';
import SessionsScreen from './src/screens/SessionsScreen';
import SessionPlayerScreen from './src/screens/SessionPlayerScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ChatScreen from './src/screens/ChatScreen';
import AudioTestScreen from './src/screens/AudioTestScreen';
import FeedbackScreen from './src/screens/FeedbackScreen';
import ThemeProvider, { ThemeContext } from './src/contexts/ThemeContext';
import AuthProvider, { AuthContext } from './src/contexts/AuthContext';

const Stack = createNativeStackNavigator();

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  // Show splash screen for 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  // Show splash screen
  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <ThemeProvider>
          <ThemeContext.Consumer>
            {({ navTheme }) => (
              <NavigationContainer theme={navTheme}>
                <StatusBar style="light" />
                <AuthContext.Consumer>
                  {({ user, loading }) => {
                    // Show loading screen while checking auth
                    if (loading) {
                      return (
                        <View style={styles.loadingContainer}>
                          <ActivityIndicator size="large" color="#b794f6" />
                        </View>
                      );
                    }
                    return (
                      <Stack.Navigator
                        screenOptions={{ headerShown: false }}
                        initialRouteName={user ? 'Sessions' : 'Welcome'}
                      >
                        <Stack.Screen name="Welcome" component={WelcomeScreen} />
                        <Stack.Screen name="Auth" component={AuthScreen} />
                        <Stack.Screen name="Sessions" component={SessionsScreen} />
                        <Stack.Screen name="Player" component={SessionPlayerScreen} />
                        <Stack.Screen name="Dashboard" component={DashboardScreen} />
                        <Stack.Screen name="Chat" component={ChatScreen} />
                        <Stack.Screen name="AudioTest" component={AudioTestScreen} />
                        <Stack.Screen name="Feedback" component={FeedbackScreen} />
                      </Stack.Navigator>
                    );
                  }}
                </AuthContext.Consumer>
              </NavigationContainer>
            )}
          </ThemeContext.Consumer>
        </ThemeProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a0b2e' // Aurora theme background
  }
});

