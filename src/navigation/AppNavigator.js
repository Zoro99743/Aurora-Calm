import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

// Screens
import IntroScreen from '../screens/IntroScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import HomeScreen from '../screens/HomeScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';
import MeditationScreen from '../screens/MeditationScreen';
import RewardsScreen from '../screens/RewardsScreen';
import TimerScreen from '../screens/TimerScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import YogaScreen from '../screens/YogaScreen';
import AsanaDetailScreen from '../screens/AsanaDetailScreen';
import ThemeSelectionScreen from '../screens/ThemeSelectionScreen';
import AvatarEditorScreen from '../screens/AvatarEditorScreen';
import PaymentScreen from '../screens/PaymentScreen';
import MoodTrackerScreen from '../screens/MoodTrackerScreen';
import BreathingScreen from '../screens/BreathingScreen';
import SleepStoriesScreen from '../screens/SleepStoriesScreen';
import AchievementsScreen from '../screens/AchievementsScreen';
import DownloadsScreen from '../screens/DownloadsScreen';
import PhoneAuthScreen from '../screens/PhoneAuthScreen';
import QRCodeScreen from '../screens/QRCodeScreen';
import QRScannerScreen from '../screens/QRScannerScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Welcome">
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="PhoneAuth" component={PhoneAuthScreen} />
        </Stack.Navigator>
    );
};

const MainTab = () => {
    const { theme } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: theme.colors.surface,
                    borderTopColor: 'transparent',
                    elevation: 5,
                    height: 60,
                    paddingBottom: 10,
                },
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.text,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Meditation') {
                        iconName = focused ? 'leaf' : 'leaf-outline';
                    } else if (route.name === 'Rewards') {
                        iconName = focused ? 'gift' : 'gift-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Meditation" component={MeditationScreen} />
            <Tab.Screen name="Rewards" component={RewardsScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
};

const AppNavigator = () => {
    const { user, loading } = useAuth();
    const [isIntroDone, setIsIntroDone] = React.useState(false);

    if (!isIntroDone) {
        return <IntroScreen onFinish={() => setIsIntroDone(true)} />;
    }

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
                <ActivityIndicator size="large" color="#1DB954" />
            </View>
        );
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {!user ? (
                <Stack.Screen name="Auth" component={AuthStack} />
            ) : (
                <Stack.Screen name="Main" component={MainTab} />
            )}
            {/* Modal/Full Screen Routes that sit on top of Tabs */}
            <Stack.Screen name="ThemeSelection" component={ThemeSelectionScreen} />
            <Stack.Screen name="Timer" component={TimerScreen} />
            <Stack.Screen name="Yoga" component={YogaScreen} />
            <Stack.Screen name="AsanaDetail" component={AsanaDetailScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="AvatarEditor" component={AvatarEditorScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen} />
            <Stack.Screen name="MoodTracker" component={MoodTrackerScreen} />
            <Stack.Screen name="Breathing" component={BreathingScreen} />
            <Stack.Screen name="SleepStories" component={SleepStoriesScreen} />
            <Stack.Screen name="Achievements" component={AchievementsScreen} />
            <Stack.Screen name="Downloads" component={DownloadsScreen} />
            <Stack.Screen name="QRCode" component={QRCodeScreen} />
            <Stack.Screen name="QRScanner" component={QRScannerScreen} />
        </Stack.Navigator>
    );
};

export default AppNavigator;
