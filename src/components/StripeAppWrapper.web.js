import React from 'react';
import { View } from 'react-native';

// On web, we skip the Stripe Provider to avoid native module errors
export const StripeAppWrapper = ({ children }) => {
    return <>{children}</>;
};
