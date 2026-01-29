import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ScreenWrapper from '../components/ScreenWrapper';

const PhoneAuthScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const { signInWithPhone } = useAuth();

    const [phoneNumber, setPhoneNumber] = useState('');
    const [verificationCode, setVerificationCode] = useState('');
    const [confirmationResult, setConfirmationResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState('phone'); // 'phone' or 'code'
    const [countdown, setCountdown] = useState(0);

    const recaptchaVerifier = useRef(null);
    const codeInputs = useRef([]);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    const formatPhoneNumber = (text) => {
        // Remove all non-numeric characters
        const cleaned = text.replace(/\D/g, '');

        // Format as +1 (XXX) XXX-XXXX
        if (cleaned.length <= 3) {
            return cleaned;
        } else if (cleaned.length <= 6) {
            return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
        } else {
            return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
        }
    };

    const handlePhoneNumberChange = (text) => {
        const formatted = formatPhoneNumber(text);
        setPhoneNumber(formatted);
    };

    const getCleanPhoneNumber = () => {
        const cleaned = phoneNumber.replace(/\D/g, '');
        return `+1${cleaned}`; // Assuming US numbers, adjust as needed
    };

    const sendVerificationCode = async () => {
        if (phoneNumber.replace(/\D/g, '').length !== 10) {
            Alert.alert('Invalid Phone Number', 'Please enter a valid 10-digit phone number');
            return;
        }

        setLoading(true);
        try {
            const cleanNumber = getCleanPhoneNumber();

            // For testing purposes, use test numbers
            // In production, implement actual Firebase phone auth

            // Simulate sending OTP
            setTimeout(() => {
                setStep('code');
                setCountdown(60);
                setLoading(false);
                Alert.alert(
                    'Verification Code Sent',
                    `A 6-digit code has been sent to ${phoneNumber}\n\nFor testing, use code: 123456`,
                    [{ text: 'OK' }]
                );
            }, 1500);

            // Actual Firebase implementation would be:
            /*
            const confirmation = await signInWithPhoneNumber(cleanNumber);
            setConfirmationResult(confirmation);
            setStep('code');
            setCountdown(60);
            setLoading(false);
            */
        } catch (error) {
            setLoading(false);
            Alert.alert('Error', error.message);
        }
    };

    const verifyCode = async () => {
        if (verificationCode.length !== 6) {
            Alert.alert('Invalid Code', 'Please enter the 6-digit verification code');
            return;
        }

        setLoading(true);
        try {
            // For testing purposes
            if (verificationCode === '123456') {
                setTimeout(() => {
                    setLoading(false);
                    Alert.alert('Success', 'Phone number verified successfully!', [
                        {
                            text: 'Continue',
                            onPress: () => navigation.replace('Main'),
                        },
                    ]);
                }, 1000);
            } else {
                setLoading(false);
                Alert.alert('Invalid Code', 'The verification code is incorrect. Please try again.');
            }

            // Actual Firebase implementation would be:
            /*
            await confirmationResult.confirm(verificationCode);
            setLoading(false);
            navigation.replace('Main');
            */
        } catch (error) {
            setLoading(false);
            Alert.alert('Error', 'Invalid verification code. Please try again.');
        }
    };

    const resendCode = () => {
        if (countdown > 0) return;

        setVerificationCode('');
        sendVerificationCode();
    };

    const handleCodeInput = (text, index) => {
        const newCode = verificationCode.split('');
        newCode[index] = text;
        const updatedCode = newCode.join('');
        setVerificationCode(updatedCode);

        // Auto-focus next input
        if (text && index < 5) {
            codeInputs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e, index) => {
        if (e.nativeEvent.key === 'Backspace' && !verificationCode[index] && index > 0) {
            codeInputs.current[index - 1]?.focus();
        }
    };

    return (
        <ScreenWrapper>
            <LinearGradient
                colors={[theme.colors.background, theme.colors.surface]}
                style={styles.container}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardView}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            style={styles.backButton}
                        >
                            <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.content}>
                        {/* Icon */}
                        <View
                            style={[
                                styles.iconContainer,
                                { backgroundColor: theme.colors.primary + '20' },
                            ]}
                        >
                            <Ionicons
                                name={step === 'phone' ? 'phone-portrait' : 'shield-checkmark'}
                                size={60}
                                color={theme.colors.primary}
                            />
                        </View>

                        {/* Title */}
                        <Text style={[styles.title, { color: theme.colors.text }]}>
                            {step === 'phone' ? 'Phone Verification' : 'Enter Verification Code'}
                        </Text>

                        {/* Subtitle */}
                        <Text style={[styles.subtitle, { color: theme.colors.text + 'CC' }]}>
                            {step === 'phone'
                                ? 'Enter your phone number to receive a verification code'
                                : `We sent a code to ${phoneNumber}`}
                        </Text>

                        {step === 'phone' ? (
                            // Phone Number Input
                            <View style={styles.inputSection}>
                                <View
                                    style={[
                                        styles.phoneInputContainer,
                                        { backgroundColor: theme.colors.surface },
                                    ]}
                                >
                                    <View style={styles.countryCode}>
                                        <Text style={[styles.countryCodeText, { color: theme.colors.text }]}>
                                            🇺🇸 +1
                                        </Text>
                                    </View>
                                    <TextInput
                                        style={[styles.phoneInput, { color: theme.colors.text }]}
                                        placeholder="(555) 123-4567"
                                        placeholderTextColor={theme.colors.text + '60'}
                                        value={phoneNumber}
                                        onChangeText={handlePhoneNumberChange}
                                        keyboardType="phone-pad"
                                        maxLength={14}
                                        autoFocus
                                    />
                                </View>

                                <TouchableOpacity
                                    style={[
                                        styles.sendButton,
                                        { backgroundColor: theme.colors.primary },
                                    ]}
                                    onPress={sendVerificationCode}
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <ActivityIndicator color="#FFF" />
                                    ) : (
                                        <Text style={styles.sendButtonText}>Send Code</Text>
                                    )}
                                </TouchableOpacity>
                            </View>
                        ) : (
                            // Verification Code Input
                            <View style={styles.inputSection}>
                                <View style={styles.codeInputContainer}>
                                    {[0, 1, 2, 3, 4, 5].map((index) => (
                                        <TextInput
                                            key={index}
                                            ref={(ref) => (codeInputs.current[index] = ref)}
                                            style={[
                                                styles.codeInput,
                                                {
                                                    backgroundColor: theme.colors.surface,
                                                    color: theme.colors.text,
                                                    borderColor: verificationCode[index]
                                                        ? theme.colors.primary
                                                        : theme.colors.surface,
                                                },
                                            ]}
                                            maxLength={1}
                                            keyboardType="number-pad"
                                            value={verificationCode[index] || ''}
                                            onChangeText={(text) => handleCodeInput(text, index)}
                                            onKeyPress={(e) => handleKeyPress(e, index)}
                                        />
                                    ))}
                                </View>

                                <TouchableOpacity
                                    style={[
                                        styles.verifyButton,
                                        { backgroundColor: theme.colors.primary },
                                    ]}
                                    onPress={verifyCode}
                                    disabled={loading || verificationCode.length !== 6}
                                >
                                    {loading ? (
                                        <ActivityIndicator color="#FFF" />
                                    ) : (
                                        <Text style={styles.verifyButtonText}>Verify & Continue</Text>
                                    )}
                                </TouchableOpacity>

                                {/* Resend Code */}
                                <View style={styles.resendContainer}>
                                    <Text style={[styles.resendText, { color: theme.colors.text + '80' }]}>
                                        Didn't receive the code?
                                    </Text>
                                    <TouchableOpacity
                                        onPress={resendCode}
                                        disabled={countdown > 0}
                                    >
                                        <Text
                                            style={[
                                                styles.resendButton,
                                                {
                                                    color:
                                                        countdown > 0
                                                            ? theme.colors.text + '40'
                                                            : theme.colors.primary,
                                                },
                                            ]}
                                        >
                                            {countdown > 0 ? `Resend in ${countdown}s` : 'Resend Code'}
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                {/* Change Number */}
                                <TouchableOpacity
                                    style={styles.changeNumberButton}
                                    onPress={() => {
                                        setStep('phone');
                                        setVerificationCode('');
                                        setCountdown(0);
                                    }}
                                >
                                    <Text style={[styles.changeNumberText, { color: theme.colors.text }]}>
                                        Change Phone Number
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        {/* Info */}
                        <View style={styles.infoContainer}>
                            <Ionicons
                                name="information-circle-outline"
                                size={16}
                                color={theme.colors.text + '80'}
                            />
                            <Text style={[styles.infoText, { color: theme.colors.text + '80' }]}>
                                {step === 'phone'
                                    ? 'Standard SMS rates may apply'
                                    : 'Enter the 6-digit code sent to your phone'}
                            </Text>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </LinearGradient>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    backButton: {
        padding: 8,
        alignSelf: 'flex-start',
    },
    content: {
        flex: 1,
        paddingHorizontal: 30,
        alignItems: 'center',
    },
    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 40,
        lineHeight: 22,
    },
    inputSection: {
        width: '100%',
        marginBottom: 30,
    },
    phoneInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        marginBottom: 20,
        paddingHorizontal: 15,
        height: 56,
    },
    countryCode: {
        paddingRight: 12,
        borderRightWidth: 1,
        borderRightColor: 'rgba(255,255,255,0.2)',
        marginRight: 12,
    },
    countryCodeText: {
        fontSize: 16,
        fontWeight: '600',
    },
    phoneInput: {
        flex: 1,
        fontSize: 18,
        fontWeight: '500',
    },
    sendButton: {
        borderRadius: 12,
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sendButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '600',
    },
    codeInputContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    codeInput: {
        width: 48,
        height: 56,
        borderRadius: 12,
        textAlign: 'center',
        fontSize: 24,
        fontWeight: 'bold',
        borderWidth: 2,
    },
    verifyButton: {
        borderRadius: 12,
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    verifyButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '600',
    },
    resendContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    resendText: {
        fontSize: 14,
        marginRight: 8,
    },
    resendButton: {
        fontSize: 14,
        fontWeight: '600',
    },
    changeNumberButton: {
        alignItems: 'center',
        padding: 10,
    },
    changeNumberText: {
        fontSize: 14,
        fontWeight: '600',
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 'auto',
        marginBottom: 30,
    },
    infoText: {
        fontSize: 12,
        marginLeft: 8,
        flex: 1,
    },
});

export default PhoneAuthScreen;
