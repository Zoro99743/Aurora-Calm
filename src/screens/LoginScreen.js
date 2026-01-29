import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Dimensions, Platform, Image, ScrollView, KeyboardAvoidingView } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { validateEmail } from '../utils/validation';
import { LinearGradient } from 'expo-linear-gradient';
import SuccessModal from '../components/SuccessModal';

const { width } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
    console.log("Rendering LoginScreen");
    const { theme } = useTheme();
    const { login, googleLogin, sendOTP, confirmOTP, forgotPassword } = useAuth();
    const [loginMethod, setLoginMethod] = useState('email'); // 'email' or 'mobile'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isDesktop, setIsDesktop] = useState(width > 768);
    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [confirmationResult, setConfirmationResult] = useState(null);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [successModalVisible, setSuccessModalVisible] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        const updateLayout = () => {
            setIsDesktop(Dimensions.get('window').width > 768);
        };
        const subscription = Dimensions.addEventListener('change', updateLayout);
        return () => subscription?.remove();
    }, []);

    const handleEmailChange = (text) => {
        setEmail(text);
        if (emailError) setEmailError('');
    };

    const handlePasswordChange = (text) => {
        setPassword(text);
        if (passwordError) setPasswordError('');
    };

    const handleEmailBlur = () => {
        if (!email) {
            setEmailError('Enter an email or phone number');
        } else if (!validateEmail(email)) {
            setEmailError('Enter a valid Gmail account');
        }
    };

    const handleSendOtp = async () => {
        if (mobile.length < 10) {
            Alert.alert('Invalid Mobile', 'Please enter a valid 10-digit mobile number.');
            return;
        }
        setLoading(true);
        try {
            // Format phone number (assuming India +91 for now, or user enters full code)
            const phoneNumber = mobile.startsWith('+') ? mobile : `+91${mobile}`;
            console.log("Attempting to send OTP to:", phoneNumber); // Debug Log

            const result = await sendOTP(phoneNumber, 'recaptcha-container');
            console.log("OTP Sent Result:", result); // Debug Log

            setConfirmationResult(result);
            setOtpSent(true);
            setSuccessMessage('verification code sent. (Use 123456 for test)');
            setSuccessModalVisible(true);
        } catch (error) {
            console.error("OTP Send Error:", error); // Debug Log
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        if (otp.length !== 6) {
            Alert.alert('Invalid OTP', 'Please enter a valid 6-digit OTP.');
            return;
        }
        setLoading(true);
        try {
            const user = await confirmOTP(confirmationResult, otp);
            console.log("Login success ✅", user);
            setOtpVerified(true);
            setSuccessMessage('OTP Verified Successfully!');
            setSuccessModalVisible(true);
        } catch (error) {
            console.error("Invalid OTP ❌", error);
            Alert.alert('Verification Failed', 'Invalid OTP. For test numbers, use the code 123456.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async () => {
        if (loginMethod === 'email') {
            if (!email) {
                setEmailError('Enter an email or phone number');
                return;
            }

            if (!validateEmail(email)) {
                setEmailError('Enter a valid Gmail account');
                return;
            }

            if (!password) {
                setPasswordError('Enter your password');
                return;
            }

            setLoading(true);
            try {
                await login(email, password);
            } catch (error) {
                setPasswordError('Incorrect password. Try again.');
                console.error("Login Error:", error);
            } finally {
                setLoading(false);
            }
        } else {
            // Mobile login is handled via OTP verification flow
            if (!otpVerified) {
                Alert.alert('Verification Required', 'Please verify your mobile number first.');
            }
        }
    };

    const handleForgotPassword = async () => {
        if (!email) {
            Alert.alert('Error', 'Please enter your email address to reset password.');
            return;
        }
        if (!validateEmail(email)) {
            Alert.alert('Error', 'Please enter a valid Gmail address.');
            return;
        }

        setLoading(true);
        try {
            await forgotPassword(email);
            Alert.alert('Success', 'Password reset email sent. Please check your inbox.');
        } catch (error) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={[styles.content, isDesktop && styles.desktopContent]}>
                        <View style={[styles.card, isDesktop && styles.desktopCard, { backgroundColor: isDesktop ? theme.colors.surface : 'transparent' }]}>
                            <View style={styles.logoContainer}>
                                <Image
                                    source={require('../assets/logo.jpg')}
                                    style={styles.logo}
                                    resizeMode="contain"
                                />
                            </View>

                            {/* Login Method Toggle */}
                            <View style={styles.toggleContainer}>
                                <TouchableOpacity
                                    style={[styles.toggleButton, loginMethod === 'email' && { backgroundColor: theme.colors.primary }]}
                                    onPress={() => setLoginMethod('email')}
                                >
                                    <Text style={[styles.toggleText, { color: loginMethod === 'email' ? '#FFF' : theme.colors.text }]}>Email</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.toggleButton, loginMethod === 'mobile' && { backgroundColor: theme.colors.primary }]}
                                    onPress={() => setLoginMethod('mobile')}
                                >
                                    <Text style={[styles.toggleText, { color: loginMethod === 'mobile' ? '#FFF' : theme.colors.text }]}>Mobile</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.form}>
                                {loginMethod === 'email' ? (
                                    <>
                                        <View style={styles.inputContainer}>
                                            <TextInput
                                                style={[
                                                    styles.input,
                                                    {
                                                        color: theme.colors.text,
                                                        backgroundColor: theme.colors.surface,
                                                        borderColor: emailError ? '#d93025' : 'transparent',
                                                        borderWidth: emailError ? 1 : 1
                                                    }
                                                ]}
                                                placeholder="Email"
                                                placeholderTextColor={theme.colors.text + '80'}
                                                value={email}
                                                onChangeText={handleEmailChange}
                                                onBlur={handleEmailBlur}
                                                autoCapitalize="none"
                                                keyboardType="email-address"
                                            />
                                            {emailError ? (
                                                <View style={styles.errorContainer}>
                                                    <Ionicons name="alert-circle" size={16} color="#d93025" />
                                                    <Text style={styles.errorText}>{emailError}</Text>
                                                </View>
                                            ) : null}
                                        </View>

                                        <View style={styles.inputContainer}>
                                            <TextInput
                                                style={[
                                                    styles.input,
                                                    {
                                                        color: theme.colors.text,
                                                        backgroundColor: theme.colors.surface,
                                                        borderColor: passwordError ? '#d93025' : 'transparent',
                                                        borderWidth: 1
                                                    }
                                                ]}
                                                placeholder="Password"
                                                placeholderTextColor={theme.colors.text + '80'}
                                                value={password}
                                                onChangeText={handlePasswordChange}
                                                secureTextEntry={!showPassword}
                                            />
                                            <TouchableOpacity
                                                style={styles.eyeIcon}
                                                onPress={() => setShowPassword(!showPassword)}
                                            >
                                                <Ionicons
                                                    name={showPassword ? "eye-off" : "eye"}
                                                    size={24}
                                                    color={theme.colors.text + '80'}
                                                />
                                            </TouchableOpacity>
                                            {passwordError ? (
                                                <View style={styles.errorContainer}>
                                                    <Ionicons name="alert-circle" size={16} color="#d93025" />
                                                    <Text style={styles.errorText}>{passwordError}</Text>
                                                </View>
                                            ) : null}
                                        </View>

                                        <TouchableOpacity style={styles.forgotPassword} onPress={handleForgotPassword} disabled={loading}>
                                            <Text style={[styles.forgotPasswordText, { color: theme.colors.text + 'B3' }]}>Forgot password?</Text>
                                        </TouchableOpacity>
                                    </>
                                ) : (
                                    <>
                                        <View style={styles.inputContainer}>
                                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                                <TextInput
                                                    style={[styles.input, { flex: 1, color: theme.colors.text, backgroundColor: theme.colors.surface }]}
                                                    placeholder="Mobile Number"
                                                    placeholderTextColor={theme.colors.text + '80'}
                                                    value={mobile}
                                                    onChangeText={setMobile}
                                                    keyboardType="phone-pad"
                                                    maxLength={10}
                                                    editable={!otpVerified}
                                                />
                                                {!otpVerified && (
                                                    <TouchableOpacity
                                                        onPress={handleSendOtp}
                                                        disabled={loading || otpSent}
                                                        style={[styles.otpButton, { backgroundColor: otpSent ? theme.colors.surface : theme.colors.primary }]}
                                                    >
                                                        <Text style={[styles.otpButtonText, { color: otpSent ? theme.colors.text : '#FFF' }]}>
                                                            {otpSent ? 'Sent' : 'Send OTP'}
                                                        </Text>
                                                    </TouchableOpacity>
                                                )}
                                                {otpVerified && (
                                                    <View style={[styles.otpButton, { backgroundColor: theme.colors.success }]}>
                                                        <Ionicons name="checkmark" size={20} color="#FFF" />
                                                    </View>
                                                )}
                                            </View>
                                        </View>

                                        {otpSent && !otpVerified && (
                                            <View style={styles.inputContainer}>
                                                <View style={{ flexDirection: 'row', gap: 10 }}>
                                                    <TextInput
                                                        style={[styles.input, { flex: 1, color: theme.colors.text, backgroundColor: theme.colors.surface }]}
                                                        placeholder="Enter OTP"
                                                        placeholderTextColor={theme.colors.text + '80'}
                                                        value={otp}
                                                        onChangeText={setOtp}
                                                        keyboardType="number-pad"
                                                        maxLength={6}
                                                    />
                                                    <TouchableOpacity
                                                        onPress={handleVerifyOtp}
                                                        disabled={loading}
                                                        style={[styles.otpButton, { backgroundColor: theme.colors.primary }]}
                                                    >
                                                        <Text style={styles.otpButtonText}>Verify</Text>
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        )}
                                        {/* Recaptcha Container for Web - Use View with nativeID */}
                                        {Platform.OS === 'web' && <View nativeID="recaptcha-container" style={styles.recaptchaContainer} />}
                                    </>
                                )}

                                {loginMethod === 'email' && (
                                    <TouchableOpacity
                                        onPress={handleLogin}
                                        disabled={loading}
                                        style={styles.buttonContainer}
                                    >
                                        <LinearGradient
                                            colors={theme.colors.primary === '#1DB954' ? ['#1DB954', '#191414'] : [theme.colors.primary, theme.colors.secondary]}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            style={styles.button}
                                        >
                                            {loading ? (
                                                <ActivityIndicator color="#FFF" />
                                            ) : (
                                                <Text style={styles.buttonText}>Sign In</Text>
                                            )}
                                        </LinearGradient>
                                    </TouchableOpacity>
                                )}

                                <View style={styles.socialContainer}>
                                    <Text style={[styles.orText, { color: theme.colors.text + '80' }]}>or sign in with</Text>
                                    <View style={styles.socialIcons}>
                                        <TouchableOpacity style={[styles.socialIcon, { backgroundColor: theme.colors.surface, borderColor: theme.colors.text + '20' }]} onPress={googleLogin}>
                                            <Ionicons name="logo-google" size={24} color={theme.colors.text} />
                                        </TouchableOpacity>

                                    </View>
                                </View>
                            </View>

                            <View style={styles.footer}>
                                <Text style={[styles.footerText, { color: theme.colors.text + 'B3' }]}>Don't have an account? </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                                    <Text style={[styles.link, { color: theme.colors.primary }]}>Sign up</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {!isDesktop && (
                            <View style={styles.bottomLogo}>
                                <Image
                                    source={require('../assets/logo.jpg')}
                                    style={styles.smallLogo}
                                    resizeMode="contain"
                                />
                                <Text style={[styles.bottomLogoText, { color: theme.colors.text }]}>Aurora Calm</Text>
                            </View>
                        )}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
            <SuccessModal
                visible={successModalVisible}
                message={successMessage}
                onClose={() => setSuccessModalVisible(false)}
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: SIZES.padding,
        justifyContent: 'center',
        alignItems: 'center',
    },
    desktopContent: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)'
        , // Dim background on desktop
    },
    card: {
        width: '100%',
        alignItems: 'center',
    },
    desktopCard: {
        width: 450,
        padding: 40,
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 40,
        height: 120,
    },
    logo: {
        width: 140,
        height: 140,
        borderRadius: 70, // Circular logo if square image
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderRadius: 30,
        padding: 4,
        marginBottom: 35,
        width: '100%',
        maxWidth: 320,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    toggleButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 25,
    },
    toggleText: {
        fontWeight: '700',
        fontSize: 14,
        letterSpacing: 0.5,
    },
    form: {
        width: '100%',
        maxWidth: 340,
        gap: 20,
    },
    inputContainer: {
        position: 'relative',
        width: '100%',
    },
    input: {
        borderRadius: 25, // More rounded
        paddingHorizontal: 20,
        paddingVertical: 16,
        fontSize: 15,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)', // Subtle border
        width: '100%',
    },
    eyeIcon: {
        position: 'absolute',
        right: 15,
        top: 16,
    },
    forgotPassword: {
        alignSelf: 'center', // Centered alignment
        marginTop: 5,
        marginBottom: 10,
    },
    forgotPasswordText: {
        fontSize: 13,
        fontWeight: '600',
        textDecorationLine: 'underline',
        opacity: 0.8,
    },
    buttonContainer: {
        marginTop: 10,
        borderRadius: 30,
        overflow: 'hidden',
        width: '100%',
        alignSelf: 'center',
        shadowColor: "#1DB954",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },
    button: {
        paddingVertical: 18, // Taller button
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
    },
    socialContainer: {
        alignItems: 'center',
        marginTop: 30,
        width: '100%',
    },
    orText: {
        fontSize: 12,
        marginBottom: 20,
        fontWeight: '500',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    socialIcons: {
        flexDirection: 'row',
        gap: 25,
    },
    socialIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        backgroundColor: 'rgba(255,255,255,0.05)', // Glassy
    },
});

export default LoginScreen;
