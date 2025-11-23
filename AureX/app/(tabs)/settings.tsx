import { useRouter } from "expo-router";
import React, { JSX, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';

const SettingsMenuItem = ({ icon, name, onPress }: { icon: any; name: string; onPress: () => void }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuItemContent}>
      <Ionicons name={icon} size={22} color="#94A3B8" />
      <Text style={styles.menuItemText}>{name}</Text>
    </View>
    <Ionicons name="chevron-forward-outline" size={22} color="#94A3B8" />
  </TouchableOpacity>
);

const SettingsToggleItem = ({ icon, name, value, onValueChange }: { icon: any; name: string; value: boolean; onValueChange: (value: boolean) => void }) => (
  <View style={styles.menuItem}>
    <View style={styles.menuItemContent}>
      <Ionicons name={icon} size={22} color="#94A3B8" />
      <Text style={styles.menuItemText}>{name}</Text>
    </View>
    <Switch
      trackColor={{ false: '#334155', true: '#818CF8' }}
      thumbColor={value ? "#f4f3f4" : "#f4f3f4"}
      onValueChange={onValueChange}
      value={value}
    />
  </View>
);


export default function SettingsScreen(): JSX.Element {
  const router = useRouter();

  const [isPushEnabled, setIsPushEnabled] = useState(true);
  const [isEmailEnabled, setIsEmailEnabled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Manage your app and account settings.</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <SettingsMenuItem icon="person-outline" name="Edit Profile" onPress={() => router.push('../profile')} />
          <SettingsMenuItem icon="lock-closed-outline" name="Change Password" onPress={() => {}} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <SettingsToggleItem
            icon="notifications-outline"
            name="Push Notifications"
            value={isPushEnabled}
            onValueChange={setIsPushEnabled}
          />
          <SettingsToggleItem
            icon="mail-outline"
            name="Email Notifications"
            value={isEmailEnabled}
            onValueChange={setIsEmailEnabled}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <SettingsToggleItem
            icon="contrast-outline"
            name="Dark Mode"
            value={isDarkMode}
            onValueChange={setIsDarkMode}
          />
          <SettingsMenuItem icon="text-outline" name="Font Size" onPress={() => {}} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support & About</Text>
          <SettingsMenuItem icon="help-circle-outline" name="Help & FAQ" onPress={() => {}} />
          <SettingsMenuItem icon="document-text-outline" name="Terms of Service" onPress={() => {}} />
          <SettingsMenuItem icon="shield-checkmark-outline" name="Privacy Policy" onPress={() => {}} />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    marginBottom: 30,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E2E8F0',
    marginBottom: 15,
    paddingLeft: 5,
  },
  menuItem: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    color: '#CBD5E1',
    fontSize: 16,
    marginLeft: 15,
  },
});