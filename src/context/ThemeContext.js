import React, { createContext, useState, useEffect, useContext } from 'react';
import { useColorScheme, Alert } from 'react-native';
import { COLORS } from '../constants/theme';

const ThemeContext = createContext();

// Define which themes are premium-only
const PREMIUM_THEMES = ['midnight', 'zen_nature', 'ocean_breath', 'cosmic_silence', 'threads', 'aurora_borealis', 'golden_hour', 'mystic_rose'];

export const ThemeProvider = ({ children, isPremium = false }) => {
    const systemScheme = useColorScheme();
    const [isDark, setIsDark] = useState(true);
    const [currentThemeName, setCurrentThemeName] = useState('default');

    // useEffect(() => {
    //     setIsDark(systemScheme === 'dark');
    // }, [systemScheme]);

    const toggleTheme = () => {
        setIsDark(prev => !prev);
        setCurrentThemeName('default'); // Reset to default when toggling manually
    };

    const setTheme = (themeName, onUpgradeNeeded) => {
        // Check if theme is premium-only
        if (PREMIUM_THEMES.includes(themeName) && !isPremium) {
            Alert.alert(
                "Premium Theme",
                "This theme is exclusive to Premium members. Upgrade to unlock all premium themes!",
                [
                    { text: "Maybe Later", style: "cancel" },
                    {
                        text: "Upgrade to Premium",
                        onPress: () => {
                            if (onUpgradeNeeded) {
                                onUpgradeNeeded();
                            }
                        }
                    }
                ]
            );
            return false;
        }

        setCurrentThemeName(themeName);
        if (themeName === 'default') {
            // Keep current isDark or maybe default to system? 
            // For now, let's not force it unless we want to.
            // But if we switch to a specific theme, we MUST respect its type.
        } else if (COLORS.themes[themeName]) {
            const themeType = COLORS.themes[themeName].type;
            if (themeType) {
                setIsDark(themeType === 'dark');
            }
        }
        return true;
    };

    // Get custom theme colors if selected, otherwise use default primary/secondary
    const customTheme = COLORS.themes && COLORS.themes[currentThemeName] ? COLORS.themes[currentThemeName] : {};

    const isPremiumTheme = (themeName) => {
        return PREMIUM_THEMES.includes(themeName);
    };

    const getAvailableThemes = () => {
        const allThemes = Object.keys(COLORS.themes);
        return {
            free: allThemes.filter(t => !PREMIUM_THEMES.includes(t)),
            premium: PREMIUM_THEMES,
            all: allThemes,
        };
    };

    const theme = {
        dark: isDark,
        colors: {
            ...COLORS, // Include all base colors (gray, error, success, etc.)
            background: isDark ? COLORS.background.dark : COLORS.background.light,
            surface: isDark ? COLORS.surface.dark : COLORS.surface.light,
            text: isDark ? COLORS.text.dark : COLORS.text.light,
            glass: isDark ? COLORS.glass.dark : COLORS.glass.light,

            // Dynamic Theme Overrides
            primary: customTheme.primary || COLORS.primary,
            secondary: customTheme.secondary || COLORS.secondary,
            accent: customTheme.accent || COLORS.accent,

            // If custom theme has specific background/surface, use them
            ...(customTheme.background ? { background: customTheme.background } : {}),
            ...(customTheme.surface ? { surface: customTheme.surface } : {}),
            ...(customTheme.text ? { text: customTheme.text } : {}),

            // Explicitly ensure gradient is present (though ...COLORS covers it, this is for clarity/safety)
            gradient: COLORS.gradient,
        },
    };

    return (
        <ThemeContext.Provider value={{
            theme,
            toggleTheme,
            isDark,
            setTheme,
            currentThemeName,
            isPremiumTheme,
            getAvailableThemes,
        }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
