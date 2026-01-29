import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, ActivityIndicator, TouchableOpacity, Image, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PAYMENT_CONFIG } from '../config/paymentConfig';

const RazorpayMockModal = ({ visible, amount, onClose, onSuccess }) => {
    const [step, setStep] = useState('loading'); // loading, methods, processing, success

    React.useEffect(() => {
        if (visible) {
            setStep('loading');
            setTimeout(() => setStep('methods'), 1500);
        }
    }, [visible]);

    const handlePay = () => {
        setStep('processing');
        setTimeout(() => {
            setStep('success');
            setTimeout(() => {
                onSuccess();
            }, 1000);
        }, 2000);
    };

    const handleUPIPress = async (appName) => {
        const upiId = PAYMENT_CONFIG.MERCHANT_UPI_ID;
        const name = PAYMENT_CONFIG.MERCHANT_NAME;
        const transactionNote = PAYMENT_CONFIG.TRANSACTION_NOTE;
        const currency = PAYMENT_CONFIG.CURRENCY;

        // Remove currency symbol if present in amount string
        const cleanAmount = amount.replace('₹', '').trim();

        let scheme = '';

        // Construct the basic UPI payload
        const urlParams = `pa=${upiId}&pn=${encodeURIComponent(name)}&tr=${Date.now()}&tn=${encodeURIComponent(transactionNote)}&am=${cleanAmount}&cu=${currency}`;

        // Determine scheme based on app
        switch (appName) {
            case 'gpay':
                scheme = `tez://upi/pay?${urlParams}`;
                break;
            case 'phonepe':
                scheme = `phonepe://pay?${urlParams}`;
                break;
            case 'paytm':
                scheme = `paytmmp://pay?${urlParams}`;
                break;
            default:
                scheme = `upi://pay?${urlParams}`;
                break;
        }

        try {
            const supported = await Linking.canOpenURL(scheme);

            if (supported) {
                await Linking.openURL(scheme);
                // Assume payment is processing in background, switch UI to processing
                setStep('processing');

                // Simulate returning from app after 5 seconds with success
                // In a real app, this would be handled by AppState change or deep link callback
                setTimeout(() => {
                    setStep('success');
                    setTimeout(onSuccess, 1000);
                }, 5000);
            } else {
                // If app not installed, fallback to standard mock flow but alert user
                // Or just proceed with mock flow silently if it's a "Mock" modal. 
                // Given user request, an Alert explains why it didn't open.
                Alert.alert(
                    "App not installed",
                    `Could not open ${appName}. Using simulator checkout instead.`,
                    [{ text: "Continue", onPress: () => handlePay() }]
                );
            }
        } catch (error) {
            console.log("UPI Error", error);
            handlePay(); // Fallback
        }
    };

    if (!visible) return null;

    return (
        <Modal transparent animationType="slide" visible={visible} onRequestClose={onClose}>
            <View style={styles.overlay}>
                <View style={styles.container}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View style={styles.merchantInfo}>
                            <View style={styles.logoBox}>
                                <Text style={styles.logoText}>A</Text>
                            </View>
                            <View>
                                <Text style={styles.merchantName}>Aurora Calm</Text>
                                <Text style={styles.merchantDesc}>Premium Subscription</Text>
                            </View>
                        </View>
                        <Text style={styles.amount}>₹{amount}</Text>
                    </View>

                    {/* Content */}
                    <View style={styles.content}>
                        {step === 'loading' && (
                            <View style={styles.center}>
                                <ActivityIndicator size="large" color="#3395FF" />
                                <Text style={styles.loadingText}>Loading Payment Methods...</Text>
                            </View>
                        )}

                        {step === 'methods' && (
                            <View>
                                <Text style={styles.methodTitle}>UPI Apps</Text>
                                <TouchableOpacity style={styles.methodRow} onPress={() => handleUPIPress('gpay')}>
                                    <Ionicons name="logo-google" size={24} color="#DB4437" />
                                    <Text style={styles.methodText}>Google Pay</Text>
                                    <Ionicons name="chevron-forward" size={20} color="#CCC" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.methodRow} onPress={() => handleUPIPress('phonepe')}>
                                    <View style={[styles.iconBox, { backgroundColor: '#6739B7' }]}>
                                        <Text style={styles.iconText}>Pe</Text>
                                    </View>
                                    <Text style={styles.methodText}>PhonePe</Text>
                                    <Ionicons name="chevron-forward" size={20} color="#CCC" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.methodRow} onPress={() => handleUPIPress('paytm')}>
                                    <View style={[styles.iconBox, { backgroundColor: '#00BAF2' }]}>
                                        <Text style={styles.iconText}>Pm</Text>
                                    </View>
                                    <Text style={styles.methodText}>Paytm</Text>
                                    <Ionicons name="chevron-forward" size={20} color="#CCC" />
                                </TouchableOpacity>

                                <Text style={[styles.methodTitle, { marginTop: 15 }]}>Cards & Netbanking</Text>
                                <TouchableOpacity style={styles.methodRow} onPress={handlePay}>
                                    <Ionicons name="card" size={24} color="#3395FF" />
                                    <Text style={styles.methodText}>Card (Visa/Mastercard)</Text>
                                    <Ionicons name="chevron-forward" size={20} color="#CCC" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.methodRow} onPress={handlePay}>
                                    <Ionicons name="earth" size={24} color="#4CAF50" />
                                    <Text style={styles.methodText}>Netbanking</Text>
                                    <Ionicons name="chevron-forward" size={20} color="#CCC" />
                                </TouchableOpacity>
                            </View>
                        )}

                        {step === 'processing' && (
                            <View style={styles.center}>
                                <ActivityIndicator size="large" color="#3395FF" />
                                <Text style={styles.loadingText}>Processing securely...</Text>
                            </View>
                        )}

                        {step === 'success' && (
                            <View style={styles.center}>
                                <Ionicons name="checkmark-circle" size={50} color="#4CAF50" />
                                <Text style={styles.successText}>Payment Successful</Text>
                            </View>
                        )}
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <View style={styles.razorpayBadge}>
                            <Text style={styles.securedText}>Secured by Razorpay</Text>
                        </View>
                        {step === 'methods' && (
                            <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: '#F9F9F9',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        minHeight: 400,
    },
    header: {
        backgroundColor: '#FFF',
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    merchantInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    logoBox: {
        width: 40,
        height: 40,
        backgroundColor: '#1E293B',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },
    logoText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 18,
    },
    merchantName: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#333',
    },
    merchantDesc: {
        fontSize: 12,
        color: '#777',
    },
    amount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    content: {
        padding: 20,
        minHeight: 250,
    },
    methodTitle: {
        fontSize: 12,
        color: '#777',
        fontWeight: 'bold',
        marginBottom: 10,
        textTransform: 'uppercase',
    },
    methodRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    methodText: {
        flex: 1,
        marginLeft: 15,
        fontSize: 16,
        color: '#333',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 40,
    },
    loadingText: {
        marginTop: 15,
        color: '#555',
        fontSize: 14,
    },
    successText: {
        marginTop: 10,
        color: '#4CAF50',
        fontWeight: 'bold',
        fontSize: 18,
    },
    footer: {
        padding: 20,
        alignItems: 'center',
    },
    razorpayBadge: {
        marginBottom: 15,
    },
    securedText: {
        fontSize: 10,
        color: '#999',
        letterSpacing: 0.5,
    },
    cancelButton: {
        padding: 10,
    },
    cancelText: {
        color: '#888',
        fontSize: 14,
    },
    iconBox: {
        width: 24,
        height: 24,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
    }
});

export default RazorpayMockModal;
