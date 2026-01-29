import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, ScrollView, Dimensions, Platform, Image } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { SIZES, COLORS } from '../constants/theme';
import { validateEmail, validatePassword as isValidPassword } from '../utils/validation';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const SignUpScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { register, sendOTP, confirmOTP } = useAuth();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [passwordErrors, setPasswordErrors] = useState([]);
    const [isDesktop, setIsDesktop] = useState(width > 768);
    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [confirmationResult, setConfirmationResult] = useState(null);
    const [usernameError, setUsernameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');
    const [mobileError, setMobileError] = useState('');

    useEffect(() => {
        const updateLayout = () => {
            setIsDesktop(Dimensions.get('window').width > 768);
        };
        const subscription = Dimensions.addEventListener('change', updateLayout);
        return () => subscription?.remove();
    }, []);

    const checkPasswordRequirements = (pwd) => {
        const errors = [];
        if (pwd.length < 8 || pwd.length > 60) errors.push('8-60 characters');
        if (!/[A-Z]/.test(pwd)) errors.push('At least 1 capital letter');
        if (!/[0-9]/.test(pwd)) errors.push('At least 1 number');
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) errors.push('At least 1 special character');
        return errors;
    };

    useEffect(() => {
        setPasswordErrors(checkPasswordRequirements(password));
    }, [password]);

    const handleSendOtp = async () => {
        if (mobile.length < 10) {
            Alert.alert('Invalid Mobile', 'Please enter a valid 10-digit mobile number.');
            return;
        }
        setLoading(true);
        try {
            // Format phone number (assuming India +91 for now, or user enters full code)
            const phoneNumber = mobile.startsWith('+') ? mobile : `+91${mobile}`;
            console.log("Attempting to send OTP to:", phoneNumber);

            const result = await sendOTP(phoneNumber, 'recaptcha-container-signup');
            setConfirmationResult(result);
            setOtpSent(true);
            Alert.alert('OTP Sent', 'A verification code has been sent to your mobile number.');
        } catch (error) {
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
            await confirmOTP(confirmationResult, otp);
            setOtpVerified(true);
            Alert.alert('Success', 'Mobile number verified successfully!');
        } catch (error) {
            Alert.alert('Error', 'Invalid OTP. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSignUp = async () => {
        let hasError = false;

        if (!username) {
            setUsernameError('Username is required');
            hasError = true;
        }

        if (!email) {
            setEmailError('Email is required');
            hasError = true;
        } else if (!validateEmail(email)) {
            setEmailError('Enter a valid Gmail account');
            hasError = true;
        }

        if (!password) {
            // Already handled by requirements list mainly, but let's be sure
            hasError = true;
        } else if (passwordErrors.length > 0) {
            hasError = true;
        }

        if (!confirmPassword) {
            setConfirmPasswordError('Please confirm your password');
            hasError = true;
        } else if (password !== confirmPassword) {
            setConfirmPasswordError('Passwords do not match');
            hasError = true;
        }

        if (!mobile) {
            setMobileError('Mobile number is required');
            hasError = true;
        } else if (mobile.length < 10) {
            setMobileError('Enter a 10-digit number');
            hasError = true;
        }

        if (hasError) return;

        if (!otpVerified) {
            Alert.alert('Verification Required', 'Please verify your mobile number first.');
            return;
        }

        setLoading(true);
        try {
            await register(email, password, username);
        } catch (error) {
            Alert.alert('Sign Up Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={[styles.scrollContent, isDesktop && styles.desktopScrollContent]} showsVerticalScrollIndicator={false}>
                <View style={[styles.card, isDesktop && styles.desktopCard, { backgroundColor: isDesktop ? theme.colors.surface : 'transparent' }]}>
                    <View style={styles.logoContainer}>
                        <Image
                            source={require('../assets/logo.jpg')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                        <Text style={[styles.title, { color: theme.colors.text }]}>Create Account</Text>
                    </View>

                    <View style={styles.form}>
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={[
                                    styles.input,
                                    {
                                        color: theme.colors.text,
                                        backgroundColor: theme.colors.surface,
                                        borderColor: usernameError ? '#d93025' : 'transparent',
                                        borderWidth: 1
                                    }
                                ]}
                                placeholder="Username"
                                placeholderTextColor={theme.colors.text + '80'}
                                value={username}
                                onChangeText={(text) => {
                                    setUsername(text);
                                    if (usernameError) setUsernameError('');
                                }}
                            />
                            {usernameError ? (
                                <View style={styles.errorContainer}>
                                    <Ionicons name="alert-circle" size={16} color="#d93025" />
                                    <Text style={styles.errorText}>{usernameError}</Text>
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
                                        borderColor: emailError ? '#d93025' : 'transparent',
                                        borderWidth: 1
                                    }
                                ]}
                                placeholder="Email (@gmail.com)"
                                placeholderTextColor={theme.colors.text + '80'}
                                value={email}
                                onChangeText={(text) => {
                                    setEmail(text);
                                    if (emailError) setEmailError('');
                                }}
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

                        {/* Mobile Number & OTP Section */}
                        <View style={styles.inputContainer}>
                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                <TextInput
                                    style={[
                                        styles.input,
                                        {
                                            flex: 1,
                                            color: theme.colors.text,
                                            backgroundColor: theme.colors.surface,
                                            borderColor: mobileError ? '#d93025' : 'transparent',
                                            borderWidth: 1
                                        }
                                    ]}
                                    placeholder="Mobile Number"
                                    placeholderTextColor={theme.colors.text + '80'}
                                    value={mobile}
                                    onChangeText={(text) => {
                                        setMobile(text);
                                        if (mobileError) setMobileError('');
                                    }}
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
                            {mobileError ? (
                                <View style={styles.errorContainer}>
                                    <Ionicons name="alert-circle" size={16} color="#d93025" />
                                    <Text style={styles.errorText}>{mobileError}</Text>
                                </View>
                            ) : null}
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
                        {Platform.OS === 'web' && <View nativeID="recaptcha-container-signup" style={{ marginTop: 10 }} />}

                        <View style={styles.inputContainer}>
                            <TextInput
                                style={[styles.input, { color: theme.colors.text, backgroundColor: theme.colors.surface }]}
                                placeholder="Password"
                                placeholderTextColor={theme.colors.text + '80'}
                                value={password}
                                onChangeText={setPassword}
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
                        </View>

                        <View style={styles.inputContainer}>
                            <TextInput
                                style={[
                                    styles.input,
                                    {
                                        color: theme.colors.text,
                                        backgroundColor: theme.colors.surface,
                                        borderColor: confirmPasswordError ? '#d93025' : 'transparent',
                                        borderWidth: 1
                                    }
                                ]}
                                placeholder="Confirm Password"
                                placeholderTextColor={theme.colors.text + '80'}
                                value={confirmPassword}
                                onChangeText={(text) => {
                                    setConfirmPassword(text);
                                    if (confirmPasswordError) setConfirmPasswordError('');
                                }}
                                secureTextEntry={!showConfirmPassword}
                            />
                            <TouchableOpacity
                                style={styles.eyeIcon}
                                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                <Ionicons
                                    name={showConfirmPassword ? "eye-off" : "eye"}
                                    size={24}
                                    color={theme.colors.text + '80'}
                                />
                            </TouchableOpacity>
                            {confirmPasswordError ? (
                                <View style={styles.errorContainer}>
                                    <Ionicons name="alert-circle" size={16} color="#d93025" />
                                    <Text style={styles.errorText}>{confirmPasswordError}</Text>
                                </View>
                            ) : null}
                        </View>

                        {/* Live Password Validation Indicator */}
                        {password.length > 0 && (
                            <View style={[styles.validationContainer, { backgroundColor: theme.colors.background }]}>
                                {['8-60 characters', 'At least 1 capital letter', 'At least 1 number', 'At least 1 special character'].map((req, index) => {
                                    const isMet = !checkPasswordRequirements(password).includes(req);
                                    return (
                                        <View key={index} style={styles.validationItem}>
                                            <Ionicons
                                                name={isMet ? "checkmark-circle" : "ellipse-outline"}
                                                size={14}
                                                color={isMet ? theme.colors.success : theme.colors.text + '80'}
                                            />
                                            <Text style={[styles.validationText, { color: isMet ? theme.colors.success : theme.colors.text + '80' }]}>
                                                {req}
                                            </Text>
                                        </View>
                                    );
                                })}
                            </View>
                        )}

                        <TouchableOpacity
                            onPress={handleSignUp}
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
                                    <Text style={styles.buttonText}>Sign Up</Text>
                                )}
                            </LinearGradient>
                        </TouchableOpacity>

                        <View style={styles.socialContainer}>
                            <Text style={[styles.orText, { color: theme.colors.text + '80' }]}>or sign up with</Text>
                            <View style={styles.socialIcons}>
                                <TouchableOpacity style={[styles.socialIcon, { backgroundColor: theme.colors.surface, borderColor: theme.colors.text + '20' }]}>
                                    <Ionicons name="logo-google" size={24} color={theme.colors.text} />
                                </TouchableOpacity>

                            </View>
                        </View>
                    </View>

                    <View style={styles.footer}>
                        <Text style={[styles.footerText, { color: theme.colors.text + 'B3' }]}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={[styles.link, { color: theme.colors.primary }]}>Sign In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: SIZES.padding,
        justifyContent: 'center',
        minHeight: '100%',
        alignItems: 'center',
    },
    desktopScrollContent: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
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
        marginBottom: 20,
    },
    logo: {
        width: 100,
        height: 100,
        marginBottom: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    form: {
        width: '100%',
        maxWidth: 350,
        gap: SIZES.medium,
    },
    inputContainer: {
        position: 'relative',
        width: '100%',
    },
    input: {
        borderRadius: 30,
        paddingHorizontal: SIZES.padding,
        paddingVertical: 14,
        fontSize: SIZES.medium,
        borderWidth: 1,
        borderColor: 'transparent',
        width: '100%',
    },
    eyeIcon: {
        position: 'absolute',
        right: 15,
        top: 14,
    },
    otpButton: {
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 30,
        height: '100%',
        minHeight: 50,
    },
    otpButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    validationContainer: {
        padding: SIZES.small,
        borderRadius: SIZES.radius,
        gap: 4,
    },
    validationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    validationText: {
        fontSize: 12,
    },
    buttonContainer: {
        marginTop: SIZES.small,
        borderRadius: 30,
        overflow: 'hidden',
        width: '100%',
        alignSelf: 'center',
    },
    button: {
        paddingVertical: 16, // Increased padding for better scale
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16, // Increased font size
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    socialContainer: {
        alignItems: 'center',
        marginTop: SIZES.large,
    },
    orText: {
        fontSize: SIZES.small,
        marginBottom: SIZES.medium,
    },
    socialIcons: {
        flexDirection: 'row',
        gap: SIZES.large,
    },
    socialIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
    },
    footer: {
        flexDirection: 'row',
        marginTop: 30,
        alignItems: 'center',
    },
    footerText: {
        fontSize: SIZES.medium,
    },
    link: {
        fontSize: SIZES.medium,
        fontWeight: 'bold',
    },
});

export default SignUpScreen;
