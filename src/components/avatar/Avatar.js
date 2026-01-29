import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Image, Animated, Easing } from 'react-native';
import Svg, { Circle, Path, Rect, G, Defs, LinearGradient, Stop, Ellipse } from 'react-native-svg';

const AnimatedG = Animated.createAnimatedComponent(G);

const Avatar = ({
    size = 150,
    skinColor = '#FFD1AA',
    hairColor = '#4A3228',
    shirtColor = '#6C63FF',
    hairStyle = 'bowl', // bowl, spiky, bun, long, bald
    eyesStyle = 'dots', // dots, closed, happy
    mouthStyle = 'smile', // smile, neutral, om
    accessory = 'none', // none, halo, thirdEye
    source,
    style,
    animate = true
}) => {
    const breathingAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        if (animate) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(breathingAnim, {
                        toValue: 1.05,
                        duration: 2500,
                        easing: Easing.inOut(Easing.sin),
                        useNativeDriver: true,
                    }),
                    Animated.timing(breathingAnim, {
                        toValue: 1,
                        duration: 2500,
                        easing: Easing.inOut(Easing.sin),
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        }
    }, [animate]);

    if (source) {
        return (
            <Animated.View style={[
                styles.container,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    backgroundColor: '#111',
                    overflow: 'hidden',
                    borderWidth: 2,
                    borderColor: 'rgba(255,255,255,0.1)',
                    transform: [{ scale: breathingAnim }]
                },
                style
            ]}>
                <Image
                    source={typeof source === 'string' ? { uri: source } : source}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                />
            </Animated.View>
        );
    }

    const renderHair = () => {
        switch (hairStyle) {
            case 'bowl':
                return <Path d="M50,90 Q50,40 100,40 Q150,40 150,90 Q150,100 140,90 Q100,70 60,90 Q50,100 50,90 Z" fill={hairColor} />;
            case 'spiky':
                return <Path d="M50,90 L60,35 L80,50 L100,20 L120,50 L140,35 L150,90 Q150,100 140,90 Q100,70 60,90 Q50,100 50,90 Z" fill={hairColor} />;
            case 'bun':
                return (
                    <G>
                        <Path d="M50,90 Q50,55 100,55 Q150,55 150,90 Q150,100 140,90 Q100,70 60,90 Q50,100 50,90 Z" fill={hairColor} />
                        <Circle cx="100" cy="40" r="20" fill={hairColor} />
                    </G>
                );
            case 'long':
                return <Path d="M50,150 L50,90 Q50,40 100,40 Q150,40 150,90 L150,150 Q120,130 100,130 Q80,130 50,150 Z" fill={hairColor} />;
            case 'bald':
                return null;
            default:
                return null;
        }
    };

    const renderEyes = () => {
        switch (eyesStyle) {
            case 'dots':
                return (
                    <G>
                        <Circle cx="80" cy="95" r="5" fill="#333" />
                        <Circle cx="120" cy="95" r="5" fill="#333" />
                    </G>
                );
            case 'closed':
                return (
                    <G>
                        <Path d="M70,95 Q80,105 90,95" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />
                        <Path d="M110,95 Q120,105 130,95" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />
                    </G>
                );
            case 'happy':
                return (
                    <G>
                        <Path d="M70,100 Q80,85 90,100" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />
                        <Path d="M110,100 Q120,85 130,100" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />
                    </G>
                );
            default:
                return <Circle cx="80" cy="95" r="5" fill="#333" />;
        }
    };

    const renderMouth = () => {
        switch (mouthStyle) {
            case 'smile':
                return <Path d="M85,115 Q100,130 115,115" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />;
            case 'neutral':
                return <Path d="M85,120 L115,120" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />;
            case 'om':
                return <Circle cx="100" cy="120" r="8" fill="none" stroke="#333" strokeWidth="3" />;
            default:
                return null;
        }
    };

    const renderAccessory = () => {
        if (accessory === 'halo') {
            return (
                <G>
                    <Ellipse cx="100" cy="20" rx="60" ry="15" fill="none" stroke="#FFD700" strokeWidth="4" />
                </G>
            );
        }
        if (accessory === 'thirdEye') {
            return <Circle cx="100" cy="75" r="4" fill="#6C63FF" shadowColor="#FFF" shadowRadius={5} />;
        }
        return null;
    };

    return (
        <View style={[styles.container, { width: size, height: size }, style]}>
            <Svg width="100%" height="100%" viewBox="0 0 200 200">
                <Defs>
                    <LinearGradient id="skinGradient" x1="0" y1="0" x2="1" y2="1">
                        <Stop offset="0" stopColor={skinColor} stopOpacity="1" />
                        <Stop offset="1" stopColor={skinColor} stopOpacity="0.8" />
                    </LinearGradient>
                </Defs>

                {/* Aura Glow Backdrop (Subtle) */}
                <Circle cx="100" cy="100" r="90" fill="rgba(29, 185, 84, 0.05)" />

                {/* Body/Shirt with breathing effect */}
                <AnimatedG style={{ transform: [{ scaleY: breathingAnim }] }}>
                    <Path
                        d="M40,170 Q100,230 160,170 L160,200 L40,200 Z"
                        fill={shirtColor}
                    />
                </AnimatedG>

                {/* Neck */}
                <Rect x="85" y="140" width="30" height="40" fill={skinColor} />

                {/* Head */}
                <Circle cx="100" cy="100" r="55" fill="url(#skinGradient)" />

                {/* Facial Features */}
                {renderHair()}
                {renderEyes()}
                {renderMouth()}
                {renderAccessory()}
            </Svg>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
});

export default Avatar;

