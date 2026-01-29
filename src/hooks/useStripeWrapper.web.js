import { Alert } from 'react-native';

export const useStripe = () => ({
    initPaymentSheet: async () => {
        console.log("Stripe mock init on web");
        return { error: null };
    },
    presentPaymentSheet: async () => {
        console.log("Stripe mock present on web");
        alert("Payment successful (Web Mock)");
        return { error: null };
    }
});
