import React from "react";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';

export default function TeacherSettingsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [emailAlerts, setEmailAlerts] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* --- HEADER --- */}
        <Text style={styles.title}>Settings</Text>

        {/* --- PROFILE SECTION --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.itemLeft}>
              <Ionicons name="person-outline" size={24} color="#818CF8" />
              <View style={styles.itemText}>
                <Text style={styles.itemLabel}>Edit Profile</Text>
                <Text style={styles.itemDescription}>Update your information</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.itemLeft}>
              <Ionicons name="lock-closed-outline" size={24} color="#818CF8" />
              <View style={styles.itemText}>
                <Text style={styles.itemLabel}>Change Password</Text>
                <Text style={styles.itemDescription}>Update your security</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
          </TouchableOpacity>
        </View>

        {/* --- NOTIFICATIONS SECTION --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          
          <View style={[styles.settingItem, styles.settingItemNoChevron]}>
            <View style={styles.itemLeft}>
              <Ionicons name="notifications-outline" size={24} color="#818CF8" />
              <View style={styles.itemText}>
                <Text style={styles.itemLabel}>Enable Notifications</Text>
                <Text style={styles.itemDescription}>Get class reminders</Text>
              </View>
            </View>
            <Switch 
              value={notificationsEnabled} 
              onValueChange={setNotificationsEnabled}
              thumbColor={notificationsEnabled ? '#818CF8' : '#94A3B8'}
              trackColor={{ false: '#334155', true: '#4C1D95' }}
            />
          </View>

          <View style={[styles.settingItem, styles.settingItemNoChevron]}>
            <View style={styles.itemLeft}>
              <Ionicons name="mail-outline" size={24} color="#818CF8" />
              <View style={styles.itemText}>
                <Text style={styles.itemLabel}>Email Alerts</Text>
                <Text style={styles.itemDescription}>Get email notifications</Text>
              </View>
            </View>
            <Switch 
              value={emailAlerts} 
              onValueChange={setEmailAlerts}
              thumbColor={emailAlerts ? '#818CF8' : '#94A3B8'}
              trackColor={{ false: '#334155', true: '#4C1D95' }}
            />
          </View>
        </View>

        {/* --- APPEARANCE SECTION --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          
          <View style={[styles.settingItem, styles.settingItemNoChevron]}>
            <View style={styles.itemLeft}>
              <Ionicons name="moon-outline" size={24} color="#818CF8" />
              <View style={styles.itemText}>
                <Text style={styles.itemLabel}>Dark Mode</Text>
                <Text style={styles.itemDescription}>Use dark theme</Text>
              </View>
            </View>
            <Switch 
              value={darkMode} 
              onValueChange={setDarkMode}
              thumbColor={darkMode ? '#818CF8' : '#94A3B8'}
              trackColor={{ false: '#334155', true: '#4C1D95' }}
            />
          </View>
        </View>

        {/* --- HELP & SUPPORT --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Help & Support</Text>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.itemLeft}>
              <Ionicons name="help-circle-outline" size={24} color="#818CF8" />
              <View style={styles.itemText}>
                <Text style={styles.itemLabel}>Help Center</Text>
                <Text style={styles.itemDescription}>Get help and support</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.itemLeft}>
              <Ionicons name="document-text-outline" size={24} color="#818CF8" />
              <View style={styles.itemText}>
                <Text style={styles.itemLabel}>Privacy Policy</Text>
                <Text style={styles.itemDescription}>View our policies</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.itemLeft}>
              <Ionicons name="information-circle-outline" size={24} color="#818CF8" />
              <View style={styles.itemText}>
                <Text style={styles.itemLabel}>About App</Text>
                <Text style={styles.itemDescription}>Version 1.0.0</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
          </TouchableOpacity>
        </View>

        {/* --- LOGOUT BUTTON --- */}
        <TouchableOpacity style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color="#F472B6" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F172A" },
  scrollContent: { padding: 20, paddingBottom: 50 },
  title: { fontSize: 28, fontWeight: "bold", color: "#E2E8F0", marginBottom: 30, marginTop: 10 },
  
  section: { marginBottom: 30 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#F1F5F9', marginBottom: 15 },
  
  settingItem: { backgroundColor: '#1E293B', borderRadius: 12, padding: 16, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  settingItemNoChevron: { justifyContent: 'space-between' },
  
  itemLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  itemText: { marginLeft: 15, flex: 1 },
  itemLabel: { fontSize: 16, fontWeight: '600', color: '#E2E8F0', marginBottom: 4 },
  itemDescription: { fontSize: 13, color: '#94A3B8' },
  
  logoutButton: { backgroundColor: '#1E293B', borderRadius: 12, padding: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#F472B6', marginTop: 30, marginBottom: 30 },
  logoutText: { color: '#F472B6', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
});
