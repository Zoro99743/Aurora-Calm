import React, { useEffect, useRef } from 'react';
import { View, Image, StyleSheet, Dimensions, Animated } from 'react-native';

const { width } = Dimensions.get('window');

const IntroScreen = ({ navigation, onFinish }) => {
    const progress = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(progress, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: false, // width is not supported by native driver
        }).start(() => {
            if (onFinish) {
                onFinish();
            } else if (navigation) {
                navigation.replace('Welcome');
            }
        });
    }, [navigation, progress, onFinish]);

    const widthInterpolated = progress.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%'],
    });

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Image
                    source={require('../assets/logo.jpg')}
                    style={styles.logo}
                    resizeMode="contain"
                />
            </View>
            <View style={styles.progressBarContainer}>
                <Animated.View style={[styles.progressBarFill, { width: widthInterpolated }]} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000000',
    },
    logoContainer: {
        width: 220,
        height: 220,
        marginBottom: 80,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 110,
        overflow: 'hidden',
        padding: 20,
    },
    logo: {
        width: '100%',
        height: '100%',
    },
    progressBarContainer: {
        width: 200,
        height: 4,
        backgroundColor: '#282828',
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#1DB954',
        borderRadius: 2,
    },
});

export default IntroScreen;
