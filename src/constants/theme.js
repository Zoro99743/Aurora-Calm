export const COLORS = {
    primary: '#1DB954', // Spotify Green
    secondary: '#1ED760', // Lighter Green
    background: {
        light: '#FFFFFF',
        dark: '#000000', // Pure Black
    },
    surface: {
        light: '#F2F2F2',
        dark: '#121212', // Dark Gray for cards
    },
    text: {
        light: '#000000',
        dark: '#FFFFFF', // Pure White
    },
    accent: '#FF8906', // Keep accent for variety
    success: '#1DB954',
    error: '#E53170',
    gray: '#B3B3B3', // Spotify Light Gray
    glass: {
        light: 'rgba(255, 255, 255, 0.8)',
        dark: 'rgba(18, 18, 18, 0.8)', // Darker glass
        border: 'rgba(255, 255, 255, 0.1)',
    },
    gradient: {
        primary: ['#1DB954', '#191414'], // Green to Black
        secondary: ['#1ED760', '#1DB954'], // Green gradient
        surface: ['rgba(255,255,255,0.8)', 'rgba(255,255,255,0.4)'],
    },
    shadow: {
        light: {
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 3,
        },
        dark: {
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.5,
            shadowRadius: 10,
            elevation: 5,
        }
    },
    themes: {
        ocean: {
            type: 'light',
            primary: '#006994',
            secondary: '#7EC8E3',
            background: '#E0F7FA',
            surface: '#FFFFFF',
            text: '#004D40',
            accent: '#FF6F00',
        },
        forest: {
            type: 'light',
            primary: '#2E7D32',
            secondary: '#81C784',
            background: '#E8F5E9',
            surface: '#FFFFFF',
            text: '#1B5E20',
            accent: '#FFD600',
        },
        sunset: {
            type: 'light',
            primary: '#D84315',
            secondary: '#FF8A65',
            background: '#FBE9E7',
            surface: '#FFFFFF',
            text: '#BF360C',
            accent: '#2962FF',
        },
        lavender: {
            type: 'light',
            primary: '#673AB7',
            secondary: '#B39DDB',
            background: '#EDE7F6',
            surface: '#FFFFFF',
            text: '#4527A0',
            accent: '#00BFA5',
        },
        midnight: {
            type: 'dark',
            primary: '#304FFE',
            secondary: '#536DFE',
            background: '#1A237E',
            surface: '#283593',
            text: '#E8EAF6',
            accent: '#FF4081',
        },
        earth: {
            type: 'light',
            primary: '#795548',
            secondary: '#A1887F',
            background: '#EFEBE9',
            surface: '#FFFFFF',
            text: '#3E2723',
            accent: '#8BC34A',
        },
        spotify: {
            type: 'dark',
            primary: '#1DB954',
            secondary: '#1ED760',
            background: '#000000',
            surface: '#121212',
            text: '#FFFFFF',
            accent: '#FFFFFF',
        },
        instagram: {
            type: 'light',
            primary: '#E1306C',
            secondary: '#C13584',
            background: '#FFFFFF',
            surface: '#FAFAFA',
            text: '#262626',
            accent: '#F56040',
        },
        threads: {
            type: 'dark',
            primary: '#FFFFFF', // White accent on black
            secondary: '#808080',
            background: '#000000',
            surface: '#101010',
            text: '#FFFFFF',
            accent: '#FFFFFF',
        },
        zen_nature: {
            type: 'dark',
            primary: '#4A6741', // Earthy Green
            secondary: '#8B4513', // Saddle Brown
            background: '#1A2416', // Dark Forest Green
            surface: '#2C3E28',
            text: '#E8E8D0', // Light Beige
            accent: '#D2B48C', // Tan
        },
        ocean_breath: {
            type: 'dark',
            primary: '#00CED1', // Dark Turquoise
            secondary: '#20B2AA', // Light Sea Green
            background: '#001F2B', // Deep Ocean Blue
            surface: '#003344',
            text: '#E0FFFF', // Light Cyan
            accent: '#40E0D0', // Turquoise
        },
        cosmic_silence: {
            type: 'dark',
            primary: '#9370DB', // Medium Purple
            secondary: '#4B0082', // Indigo
            background: '#0B0B19', // Deep Space
            surface: '#16162E',
            text: '#E6E6FA', // Lavender
            accent: '#FFD700', // Gold (Stars)
        },
        aurora_borealis: {
            type: 'dark',
            primary: '#00FFA3', // Bright Aurora Green
            secondary: '#B794F6', // Vibrant Purple
            background: '#0A0E27', // Deep Night Sky
            surface: '#1A1F3A',
            text: '#E0F2F7', // Ice Blue
            accent: '#FF6EC7', // Magenta Pink
        },
        golden_hour: {
            type: 'dark',
            primary: '#FFB347', // Warm Orange
            secondary: '#FFD700', // Golden Yellow
            background: '#1C1410', // Deep Brown
            surface: '#2A1F1A',
            text: '#FFF8E7', // Cream
            accent: '#FF6B35', // Sunset Orange
        },
        mystic_rose: {
            type: 'dark',
            primary: '#FF1493', // Deep Pink
            secondary: '#C71585', // Medium Violet Red
            background: '#1A0A14', // Deep Burgundy Black
            surface: '#2D1B28',
            text: '#FFE4F1', // Light Pink
            accent: '#FFD700', // Gold
        },
    }
};

export const SIZES = {
    base: 8,
    small: 12,
    font: 14,
    medium: 16,
    large: 20,
    extraLarge: 28,
    huge: 36,
    padding: 24,
    radius: 16,
    icon: 24,
};

export const FONTS = {
    regular: 'System', // Replace with custom font if loaded
    bold: 'System',
    light: 'System',
};
