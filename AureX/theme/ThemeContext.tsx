import React, { createContext, useState, useEffect, useContext, ReactNode, useMemo } from 'react';
import { useColorScheme, Appearance, StyleSheet, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ColorTheme {
    primary: string;
    background: string;
    card: string;
    text: string;
    secondaryText: string;
    border: string;
    notification: string;
    inputBackground: string;
    link: string;
    success: string;
    danger: string;
}

export interface Theme {
    iaDark: boolean;
    colors: ColorTheme;
}

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
    theme: Theme;
    isDark: boolean;
    setCustomTheme: (mode: ThemeMode) => void;
    themeMode: ThemeMode;
}

const DarkTheme: Theme = {
    iaDark: true,
    colors: {
        primary: '#818CF8', background: '#0F172A', card: '#1E293B', text: '#E2E8F0',
        secondaryText: '#94A3B8', border: '#334155', notification: '#F472B6',
        inputBackground: '#1E293B', link: '#818CF8', success: '#34D399', danger: '#F472B6',
    },
};

const LightTheme: Theme = {
    iaDark: false,
    colors: {
        primary: '#4F46E5', background: '#F8FAFC', card: '#FFFFFF', text: '#0F172A',
        secondaryText: '#64748B', border: '#E2E8F0', notification: '#EC4899',
        inputBackground: '#F1F5F9', link: '#4F46E5', success: '#10B981', danger: '#EF4444',
    },
};

const THEME_KEY = 'user-theme-preference';

const initialContext: ThemeContextType = {
    theme: DarkTheme,
    isDark: true,
    setCustomTheme: () => {},
    themeMode: 'dark'
};

const ThemeContext = createContext<ThemeContextType>(initialContext);

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const systemTheme = useColorScheme() || 'light';
    const [currentTheme, setCurrentTheme] = useState<Theme>(DarkTheme);
    const [themeMode, setThemeMode] = useState<ThemeMode>('system');

    const updateTheme = (mode: ThemeMode, system: 'light' | 'dark') => {
        let newTheme: Theme;
        if (mode === 'light') {
            newTheme = LightTheme;
        } else if (mode === 'dark') {
            newTheme = DarkTheme;
        } else {
            newTheme = system === 'dark' ? DarkTheme : LightTheme;
        }
        setCurrentTheme(newTheme);
    };

    useEffect(() => {
        const loadTheme = async () => {
            try {
                const storedThemeMode = await AsyncStorage.getItem(THEME_KEY);
                const initialMode: ThemeMode = (storedThemeMode as ThemeMode) || 'system';
                setThemeMode(initialMode);
                updateTheme(initialMode, systemTheme);
            } catch (e) {
                updateTheme('system', systemTheme);
            }
        };
        loadTheme();
    }, [systemTheme]);

    useEffect(() => {
        if (Platform.OS !== 'web') {
            const subscription = Appearance.addChangeListener(({ colorScheme }) => {
                if (themeMode === 'system') {
                    updateTheme('system', colorScheme as 'light' | 'dark');
                }
            });
            return () => subscription.remove();
        }
    }, [themeMode]);

    const setCustomTheme = async (mode: ThemeMode) => {
        setThemeMode(mode);
        await AsyncStorage.setItem(THEME_KEY, mode);
        updateTheme(mode, systemTheme);
    };

    const isDark = currentTheme.iaDark;

    const contextValue: ThemeContextType = useMemo(() => ({
        theme: currentTheme,
        isDark,
        setCustomTheme,
        themeMode
    }), [currentTheme, isDark, themeMode]);

    return (
        <ThemeContext.Provider value={contextValue}>
            {children}
        </ThemeContext.Provider>
    );
};