import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, Switch, ViewStyle, TextStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import { useTheme, Theme } from '../../theme/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface MenuItemProps {
    icon: keyof typeof Ionicons.glyphMap;
    name: string;
    onPress: () => void;
    value?: boolean;
    onValueChange?: (value: boolean) => void;
    isToggle?: boolean;
}

const SettingMenuItem: React.FC<MenuItemProps> = ({ icon, name, onPress, value, onValueChange, isToggle }) => {
    const { theme } = useTheme();
    const styles = getStyles(theme);

    return (
        <TouchableOpacity style={styles.menuItem} onPress={onPress} disabled={isToggle}>
            <View style={styles.menuItemContent}>
                <Ionicons name={icon} size={22} color={theme.colors.primary} />
                <Text style={styles.menuItemText}>{name}</Text>
            </View>
            {isToggle ? (
                <Switch
                    trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                    thumbColor={theme.colors.card}
                    ios_backgroundColor={theme.colors.border}
                    onValueChange={onValueChange}
                    value={value}
                />
            ) : (
                <Ionicons name="chevron-forward-outline" size={22} color={theme.colors.secondaryText} />
            )}
        </TouchableOpacity>
    );
};

const SettingsScreen: React.FC = () => {
    const router = useRouter();
    const { theme, isDark, setCustomTheme } = useTheme();

    const handleThemeToggle = (value: boolean) => {
        setCustomTheme(value ? 'dark' : 'light');
    };

    const handleLogout = async () => {
        await AsyncStorage.removeItem('userData');
        router.replace('/login');
    };

    const styles = getStyles(theme);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.title}>Settings</Text>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Theme</Text>
                    <SettingMenuItem
                        icon="color-palette-outline"
                        name="Dark Mode"
                        isToggle={true}
                        value={isDark}
                        onValueChange={handleThemeToggle}
                        onPress={() => {}}
                    />
                    <SettingMenuItem
                        icon="sync-outline"
                        name="Sync with System Theme"
                        onPress={() => setCustomTheme('system')}
                    />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account</Text>
                    <SettingMenuItem icon="person-outline" name="Edit Profile" onPress={() => router.push('/(tabs)/profile')} />
                    <SettingMenuItem icon="notifications-outline" name="Notification Preferences" onPress={() => {}} />
                    <SettingMenuItem icon="lock-closed-outline" name="Privacy & Security" onPress={() => {}} />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Support</Text>
                    <SettingMenuItem icon="information-circle-outline" name="About AureX" onPress={() => {}} />
                    <SettingMenuItem icon="document-text-outline" name="Terms of Service" onPress={() => {}} />
                </View>

                <TouchableOpacity style={[styles.btn, styles.logoutBtn]} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={22} color="white" />
                    <Text style={styles.btnText}>Logout</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

const getStyles = (theme: Theme) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: theme.colors.text,
        marginBottom: 20,
        marginTop: 10,
    },
    section: {
        marginTop: 20,
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: theme.colors.secondaryText,
        marginBottom: 15,
        marginLeft: 5,
    },
    menuItem: {
        backgroundColor: theme.colors.card,
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingVertical: 18,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: theme.colors.border,
    } as ViewStyle,
    menuItemContent: {
        flexDirection: 'row',
        alignItems: 'center',
    } as ViewStyle,
    menuItemText: {
        color: theme.colors.text,
        fontSize: 16,
        marginLeft: 15,
    } as TextStyle,
    btn: {
        width: "100%",
        padding: 18,
        borderRadius: 12,
        alignItems: "center",
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 30,
    } as ViewStyle,
    logoutBtn: {
        backgroundColor: theme.colors.danger,
    } as ViewStyle,
    btnText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16,
        marginLeft: 10,
    } as TextStyle,
});

export default SettingsScreen;