import React from 'react';
import { Tabs, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, Platform } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

const TabsLayout: React.FC = () => {
    const { theme } = useTheme();
    const router = useRouter();

    const openSidebar = () => {
        // Simulate Sidebar/Drawer by navigating to the Settings screen
        router.push('/(tabs)/settings');
    };

    const screenOptions = {
        headerShown: true,
        headerStyle: {
            backgroundColor: theme.colors.card,
            borderBottomColor: theme.colors.border,
            borderBottomWidth: Platform.OS === 'web' || !theme.iaDark ? 1 : 0.5,
        },
        headerTitleStyle: {
            color: theme.colors.text,
        },
        // Menu button for simulated sidebar (accessible on all platforms)
        headerLeft: () => (
            <TouchableOpacity onPress={openSidebar} style={{ marginLeft: 15 }}>
                <Ionicons name="menu-outline" size={30} color={theme.colors.primary} />
            </TouchableOpacity>
        ),
        headerRight: () => (
            <TouchableOpacity onPress={() => router.push('/(tabs)/profile')} style={{ marginRight: 15 }}>
                <Ionicons name="person-circle-outline" size={30} color={theme.colors.secondaryText} />
            </TouchableOpacity>
        ),
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.secondaryText,
        tabBarShowLabel: true,
        tabBarStyle: {
            backgroundColor: theme.colors.card,
            borderTopColor: theme.colors.border,
            height: Platform.OS === 'web' ? 70 : 60, // Better spacing for web
            paddingBottom: Platform.OS === 'web' ? 10 : 5,
            paddingTop: 5,
        },
        tabBarLabelStyle: {
            fontSize: 12,
        }
    };

    return (
        <Tabs screenOptions={screenOptions as any}>
            <Tabs.Screen
                name="dashboard"
                options={{
                    title: 'Dashboard',
                    tabBarIcon: ({ color, size }: { color: string, size: number }) => (
                        <Ionicons name="grid-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="timetable" // Dedicated Timetable Screen
                options={{
                    title: 'Timetable',
                    tabBarIcon: ({ color, size }: { color: string, size: number }) => (
                        <Ionicons name="calendar-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="notes"
                options={{
                    title: 'Notes',
                    tabBarIcon: ({ color, size }: { color: string, size: number }) => (
                        <Ionicons name="reader-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="qr-code"
                options={{
                    title: 'Scan QR',
                    tabBarIcon: ({ color, size }: { color: string, size: number }) => (
                        <Ionicons name="qr-code-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="settings" // Settings screen doubles as the sidebar menu
                options={{
                    title: 'Settings',
                    tabBarIcon: ({ color, size }: { color: string, size: number }) => (
                        <Ionicons name="settings-outline" size={size} color={color} />
                    ),
                }}
            />
            {/* Hidden tabs, accessed via direct navigation */}
            <Tabs.Screen name="profile" options={{ href: null, title: 'Profile' }} />
            <Tabs.Screen name="attendance" options={{ href: null, title: 'Teacher Attendance' }} />
        </Tabs>
    );
}

export default TabsLayout;