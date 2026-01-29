import React from 'react';
import { StripeProvider } from '@stripe/stripe-react-native';

export const StripeAppWrapper = ({ children }) => {
    return (
        <StripeProvider publishableKey="pk_test_placeholder_key_for_india_demo">
            {children}
        </StripeProvider>
    );
};
