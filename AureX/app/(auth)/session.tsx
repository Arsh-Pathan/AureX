import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'; // <-- Enabled

export default function SessionManager() {
    const router = useRouter();

    useEffect(() => {
        const checkSession = async () => {
            try {
                const userData = await AsyncStorage.getItem('userData');
                if (userData) {
                    router.replace('../(tabs)/dashboard');
                } else {
                    router.replace('../login');
                }
            } catch (error) {
                console.error("Failed to check session:", error);
                router.replace('../login');
            }
        };

        checkSession();
    }, []);

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#fff" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0F172A', // Using hardcoded dark theme background for initial loading
    },
});