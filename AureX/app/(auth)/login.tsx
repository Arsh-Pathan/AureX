import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, TextInput, Alert, StyleSheetProperties } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme, Theme } from '../../theme/ThemeContext';

const getStyles = (theme: Theme) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        justifyContent: 'center',
    },
    content: {
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: theme.colors.text,
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: theme.colors.secondaryText,
        marginBottom: 30,
        textAlign: 'center',
    },
    inputContainer: {
        backgroundColor: theme.colors.card,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        paddingHorizontal: 15,
        borderWidth: theme.iaDark ? 0 : 1,
        borderColor: theme.colors.border,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        color: theme.colors.text,
        fontSize: 16,
        paddingVertical: 15,
    },
    button: {
        backgroundColor: theme.colors.primary,
        borderRadius: 12,
        paddingVertical: 18,
        alignItems: 'center',
        marginTop: 20,
    },
    buttonText: {
        color: theme.colors.card, // Primary button text is white or card background
        fontSize: 16,
        fontWeight: 'bold',
    },
    linkText: {
        color: theme.colors.secondaryText,
        textAlign: 'center',
        marginTop: 20,
    },
});

const LoginScreen: React.FC = () => {
    const router = useRouter();
    const { theme } = useTheme();
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Please fill in all fields.");
            return;
        }

        // MOCK LOGIN SUCCESS
        try {
            // Simulate API call and successful response with user data
            const mockUserData = { id: 'user123', email, name: 'Arsh Pathan', role: 'student' };

            await AsyncStorage.setItem('userData', JSON.stringify(mockUserData));
            router.replace('../(tabs)/dashboard');
        } catch (error) {
            Alert.alert("Error", "Could not log in. Check console.");
        }
    };

    const styles = getStyles(theme);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Welcome Back</Text>
                <Text style={styles.subtitle}>Sign in to continue</Text>

                <View style={styles.inputContainer}>
                    <Ionicons name="mail-outline" size={22} color={theme.colors.secondaryText} style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        placeholderTextColor={theme.colors.secondaryText}
                        keyboardType="email-address"
                        value={email}
                        onChangeText={setEmail}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Ionicons name="lock-closed-outline" size={22} color={theme.colors.secondaryText} style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor={theme.colors.secondaryText}
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />
                </View>

                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push('../register')}>
                    <Text style={styles.linkText}>Don't have an account? Register</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

export default LoginScreen;