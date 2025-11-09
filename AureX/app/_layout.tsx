import { Stack, Redirect } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeProvider, useTheme } from '../theme/ThemeContext'; // Import ThemeProvider

const SessionManager: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const checkSession = async () => {
            try {
                const userData = await AsyncStorage.getItem('userData');
                setIsAuthenticated(!!userData);
            } catch (error) {
                console.error("Failed to check session:", error);
            } finally {
                setIsLoading(false);
            }
        };
        checkSession();
    }, []);

    if (isLoading) {
        // Fallback style for pre-theme load
        return (
            <View style={sessionStyles.container}>
                <ActivityIndicator size="large" color="#818CF8" />
            </View>
        );
    }

    // Redirect logic: If authenticated, go to tabs. If not, go to the landing page.
    if (isAuthenticated) {
        return <Redirect href="/dashboard" />;
    } else {
        return <Redirect href="/login" />;
    }
}

const sessionStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0F172A',
    },
});

export default function RootLayout() {
    return (
        <ThemeProvider>
            <AppStack />
        </ThemeProvider>
    );
}

const AppStack: React.FC = () => {
    const { theme } = useTheme();

    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: theme.colors.card,
                },
                headerTintColor: theme.colors.text,
            }}
        >
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="session" options={{ headerShown: false }} />
        </Stack>
    );
}