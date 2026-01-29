import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ThemeProvider } from './src/context/ThemeContext';
import { AuthProvider } from './src/context/AuthContext';
import { SessionProvider } from './src/context/SessionContext';
import { MoodProvider } from './src/context/MoodContext';
import { AchievementProvider } from './src/context/AchievementContext';
import { SleepProvider } from './src/context/SleepContext';
import { DownloadProvider } from './src/context/DownloadContext';
import { UserProvider, useUser } from './src/context/UserContext';
import AppNavigator from './src/navigation/AppNavigator';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet } from 'react-native';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Something went wrong.</Text>
          <Text style={styles.errorText}>{this.state.error?.toString()}</Text>
        </View>
      );
    }

    return this.props.children;
  }
}

// Inner component to access UserContext
const AppContent = () => {
  const { isPremium } = useUser();

  return (
    <ThemeProvider isPremium={isPremium}>
      <MoodProvider>
        <AchievementProvider>
          <SleepProvider>
            <DownloadProvider isPremium={isPremium}>
              <SessionProvider>
                <AuthProvider>
                  <NavigationContainer>
                    <AppNavigator />
                    <StatusBar style="light" />
                  </NavigationContainer>
                </AuthProvider>
              </SessionProvider>
            </DownloadProvider>
          </SleepProvider>
        </AchievementProvider>
      </MoodProvider>
    </ThemeProvider>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <UserProvider>
        <AppContent />
      </UserProvider>
    </ErrorBoundary>
  );
}

// Last Updated: Premium Features System Integrated (UserContext, Download Quota, Premium Themes)

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#000',
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: 10,
  },
  errorText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
});
