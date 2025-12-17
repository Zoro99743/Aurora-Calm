import React, { useState, useContext } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import { ThemeContext } from '../contexts/ThemeContext';
import { AuthContext } from '../contexts/AuthContext';
import { useThemeAnimations } from '../hooks/useThemeAnimations';

/**
 * Feedback Form Screen
 * Allows users to submit feedback about the app
 */
const FeedbackScreen = ({ navigation }) => {
    const { theme } = useContext(ThemeContext);
    const { user } = useContext(AuthContext);

    // Theme animations
    const { entranceStyle } = useThemeAnimations({
        enableEntrance: true,
        autoStart: true,
    });

    const [feedbackType, setFeedbackType] = useState('general');
    const [rating, setRating] = useState(0);
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [email, setEmail] = useState(user?.email || '');
    const [submitting, setSubmitting] = useState(false);

    const feedbackTypes = [
        { id: 'bug', label: 'Bug Report', icon: '🐛' },
        { id: 'feature', label: 'Feature', icon: '💡' },
        { id: 'general', label: 'General', icon: '💬' },
        { id: 'praise', label: 'Praise', icon: '❤️' },
    ];

    const handleSubmit = async () => {
        // Validation
        if (!subject.trim()) {
            Alert.alert('Missing Subject', 'Please enter a subject for your feedback.');
            return;
        }
        if (!message.trim()) {
            Alert.alert('Missing Message', 'Please enter your feedback message.');
            return;
        }
        if (rating === 0) {
            Alert.alert('Missing Rating', 'Please rate your experience.');
            return;
        }

        setSubmitting(true);

        try {
            const feedbackData = {
                type: feedbackType,
                rating,
                subject: subject.trim(),
                message: message.trim(),
                email: email.trim(),
                userId: user?.id,
                userName: user?.name,
                timestamp: new Date().toISOString(),
                appVersion: '1.0.0',
            };

            console.log('Feedback submitted:', feedbackData);
            await new Promise(resolve => setTimeout(resolve, 1000));

            Alert.alert(
                'Thank You! 🙏',
                'Your feedback has been submitted successfully. We appreciate your input!',
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            setFeedbackType('general');
                            setRating(0);
                            setSubject('');
                            setMessage('');
                            navigation.goBack();
                        },
                    },
                ]
            );
        } catch (error) {
            console.error('Error submitting feedback:', error);
            Alert.alert(
                'Submission Failed',
                'There was an error submitting your feedback. Please try again later.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    const renderStars = () => {
        return (
            <View style={styles.starsContainer}>
                {[1, 2, 3, 4, 5].map((star) => (
                    <TouchableOpacity
                        key={star}
                        onPress={() => setRating(star)}
                        style={styles.starButton}
                        activeOpacity={0.7}
                    >
                        <Text
                            style={[
                                styles.star,
                                { color: star <= rating ? theme.primary : theme.border }
                            ]}
                        >
                            {star <= rating ? '★' : '☆'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        );
    };

    return (
        <GradientBackground colors={theme.background}>
            <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                >
                    <Animated.View style={[styles.content, entranceStyle]}>
                        {/* Header with Back Button */}
                        <View style={styles.header}>
                            <TouchableOpacity
                                onPress={() => {
                                    console.log('Back button pressed');
                                    if (navigation.canGoBack()) {
                                        navigation.goBack();
                                    } else {
                                        navigation.navigate('Dashboard');
                                    }
                                }}
                                style={[styles.backButton, { backgroundColor: theme.glass }]}
                                activeOpacity={0.8}
                            >
                                <Text style={[styles.backButtonText, { color: theme.text }]}>
                                    ← Back
                                </Text>
                            </TouchableOpacity>

                            <Text style={[styles.title, { color: theme.text }]}>
                                📝 Feedback
                            </Text>
                            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                                Help us improve your meditation experience
                            </Text>
                        </View>

                        <ScrollView
                            style={styles.scrollView}
                            showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps="handled"
                        >
                            {/* Feedback Type Selection */}
                            <GlassCard style={styles.section} animated={false}>
                                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                                    Feedback Type
                                </Text>
                                <View style={styles.typeGrid}>
                                    {feedbackTypes.map((type) => (
                                        <TouchableOpacity
                                            key={type.id}
                                            onPress={() => setFeedbackType(type.id)}
                                            activeOpacity={0.8}
                                            style={[
                                                styles.typeButton,
                                                {
                                                    borderColor: feedbackType === type.id ? theme.primary : theme.border,
                                                    backgroundColor: feedbackType === type.id
                                                        ? theme.primary + '30'
                                                        : theme.glassDark,
                                                },
                                            ]}
                                        >
                                            <Text style={styles.typeIcon}>{type.icon}</Text>
                                            <Text
                                                style={[
                                                    styles.typeLabel,
                                                    {
                                                        color: feedbackType === type.id ? theme.primary : theme.textSecondary,
                                                    },
                                                ]}
                                            >
                                                {type.label}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </GlassCard>

                            {/* Rating */}
                            <GlassCard style={styles.section} animated={false}>
                                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                                    Rate Your Experience
                                </Text>
                                {renderStars()}
                                {rating > 0 && (
                                    <Text style={[styles.ratingText, { color: theme.secondary }]}>
                                        {rating === 5 && '🌟 Excellent!'}
                                        {rating === 4 && '😊 Great!'}
                                        {rating === 3 && '👍 Good'}
                                        {rating === 2 && '😐 Okay'}
                                        {rating === 1 && '😞 Needs Improvement'}
                                    </Text>
                                )}
                            </GlassCard>

                            {/* Subject */}
                            <GlassCard style={styles.section} animated={false}>
                                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                                    Subject
                                </Text>
                                <TextInput
                                    style={[
                                        styles.input,
                                        {
                                            color: theme.text,
                                            borderColor: theme.border,
                                            backgroundColor: theme.glassDark,
                                        },
                                    ]}
                                    placeholder="Brief summary of your feedback"
                                    placeholderTextColor={theme.muted}
                                    value={subject}
                                    onChangeText={setSubject}
                                    maxLength={100}
                                />
                            </GlassCard>

                            {/* Message */}
                            <GlassCard style={styles.section} animated={false}>
                                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                                    Your Feedback
                                </Text>
                                <TextInput
                                    style={[
                                        styles.textArea,
                                        {
                                            color: theme.text,
                                            borderColor: theme.border,
                                            backgroundColor: theme.glassDark,
                                        },
                                    ]}
                                    placeholder="Tell us more about your experience, suggestions, or issues..."
                                    placeholderTextColor={theme.muted}
                                    value={message}
                                    onChangeText={setMessage}
                                    multiline
                                    numberOfLines={6}
                                    maxLength={1000}
                                    textAlignVertical="top"
                                />
                                <Text style={[styles.charCount, { color: theme.muted }]}>
                                    {message.length}/1000
                                </Text>
                            </GlassCard>

                            {/* Email (Optional) */}
                            <GlassCard style={styles.section} animated={false}>
                                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                                    Email (Optional)
                                </Text>
                                <Text style={[styles.helperText, { color: theme.muted }]}>
                                    If you'd like us to follow up with you
                                </Text>
                                <TextInput
                                    style={[
                                        styles.input,
                                        {
                                            color: theme.text,
                                            borderColor: theme.border,
                                            backgroundColor: theme.glassDark,
                                        },
                                    ]}
                                    placeholder="your.email@example.com"
                                    placeholderTextColor={theme.muted}
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            </GlassCard>

                            {/* Submit Button */}
                            <TouchableOpacity
                                onPress={handleSubmit}
                                disabled={submitting}
                                activeOpacity={0.9}
                                style={[
                                    styles.submitButton,
                                    submitting && styles.submitButtonDisabled,
                                ]}
                            >
                                <LinearGradient
                                    colors={submitting ? [theme.muted, theme.muted] : [theme.primary, theme.secondary]}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.submitGradient}
                                >
                                    <Text style={styles.submitButtonText}>
                                        {submitting ? 'Submitting...' : 'Submit Feedback 📤'}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            {/* Privacy Note */}
                            <View style={[styles.privacyNote, { backgroundColor: theme.glassDark }]}>
                                <Text style={[styles.privacyText, { color: theme.muted }]}>
                                    🔒 Your feedback is confidential and helps us improve the app.
                                    We respect your privacy and won't share your information.
                                </Text>
                            </View>

                            <View style={{ height: 40 }} />
                        </ScrollView>
                    </Animated.View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    backButton: {
        alignSelf: 'flex-start',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    backButtonText: {
        fontSize: 16,
        fontWeight: '700',
    },
    title: {
        fontSize: 36,
        fontWeight: '800',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 22,
    },
    scrollView: {
        flex: 1,
        paddingHorizontal: 20,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
    },
    helperText: {
        fontSize: 13,
        marginBottom: 8,
    },
    typeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    typeButton: {
        flex: 1,
        minWidth: '45%',
        paddingVertical: 20,
        paddingHorizontal: 12,
        borderRadius: 16,
        borderWidth: 2,
        alignItems: 'center',
    },
    typeIcon: {
        fontSize: 32,
        marginBottom: 6,
    },
    typeLabel: {
        fontSize: 14,
        fontWeight: '700',
    },
    starsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
        marginVertical: 12,
    },
    starButton: {
        padding: 4,
    },
    star: {
        fontSize: 44,
    },
    ratingText: {
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '700',
        marginTop: 8,
    },
    input: {
        borderWidth: 1.5,
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        fontWeight: '500',
    },
    textArea: {
        borderWidth: 1.5,
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        fontWeight: '500',
        minHeight: 150,
    },
    charCount: {
        textAlign: 'right',
        fontSize: 12,
        marginTop: 6,
        fontWeight: '600',
    },
    submitButton: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 10,
        marginBottom: 16,
    },
    submitButtonDisabled: {
        opacity: 0.6,
    },
    submitGradient: {
        paddingVertical: 20,
        paddingHorizontal: 32,
        alignItems: 'center',
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    privacyNote: {
        marginTop: 8,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    privacyText: {
        fontSize: 13,
        lineHeight: 20,
        textAlign: 'center',
        fontWeight: '500',
    },
});

export default FeedbackScreen;
