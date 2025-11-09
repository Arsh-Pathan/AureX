import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, Image, ViewStyle, TextStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import { useTheme, Theme } from '../../theme/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileMenuItem: React.FC<{ icon: keyof typeof Ionicons.glyphMap; name: string; onPress: () => void; theme: Theme }> = ({ icon, name, onPress, theme }) => (
    <TouchableOpacity style={getStyles(theme).menuItem} onPress={onPress}>
        <View style={getStyles(theme).menuItemContent}>
            <Ionicons name={icon} size={22} color={theme.colors.primary} />
            <Text style={getStyles(theme).menuItemText}>{name}</Text>
        </View>
        <Ionicons name="chevron-forward-outline" size={22} color={theme.colors.secondaryText} />
    </TouchableOpacity>
);

const ProfileScreen: React.FC = () => {
    const router = useRouter();
    const { theme } = useTheme();

    const handleLogout = async () => {
        await AsyncStorage.removeItem('userData');
        router.replace('/login');
    };

    const styles = getStyles(theme);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>

                <View style={styles.header}>
                    {/* Note: In a real app, use a remote URI or ensure local image path is correct */}
                    <View style={styles.avatarPlaceholder}>
                        <Ionicons name="person" size={50} color={theme.colors.card} />
                    </View>
                    <Text style={styles.name}>Arsh Pathan</Text>
                    <Text style={styles.email}>mail.arsh.pathan@gmail.com</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account Details</Text>
                    <View style={styles.detailsContainer}>
                        <View style={styles.detailItem}>
                            <Ionicons name="id-card-outline" size={20} color={theme.colors.secondaryText} />
                            <Text style={styles.detailText}>Student ID: 64</Text>
                        </View>
                        <View style={styles.detailItem}>
                            <Ionicons name="school-outline" size={20} color={theme.colors.secondaryText} />
                            <Text style={styles.detailText}>Major: Computer Science</Text>
                        </View>
                        <View style={styles.detailItem}>
                            <Ionicons name="calendar-outline" size={20} color={theme.colors.secondaryText} />
                            <Text style={styles.detailText}>Joined: 7/8/2025</Text>
                        </View>
                    </View>
                </View>


                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Settings</Text>
                    <ProfileMenuItem icon="lock-closed-outline" name="Change Password" onPress={() => {}} theme={theme} />
                    <ProfileMenuItem icon="settings-outline" name="General Settings" onPress={() => router.push('/(tabs)/settings')} theme={theme} />
                    <ProfileMenuItem icon="help-circle-outline" name="Help & Support" onPress={() => {}} theme={theme} />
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
    header: {
        alignItems: 'center',
        paddingVertical: 30,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    avatarPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 15,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: theme.colors.primary,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    email: {
        fontSize: 16,
        color: theme.colors.secondaryText,
        marginTop: 4,
    },
    section: {
        marginTop: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: 15,
    },
    detailsContainer: {
        backgroundColor: theme.colors.card,
        borderRadius: 12,
        padding: 15,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
    },
    detailText: {
        color: theme.colors.text,
        fontSize: 16,
        marginLeft: 15,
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

export default ProfileScreen;