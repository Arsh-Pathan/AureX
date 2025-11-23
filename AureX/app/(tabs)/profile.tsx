import { useRouter } from "expo-router";
import React, { JSX } from "react";
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';

const ProfileMenuItem = ({ icon, name, onPress }: { icon: any; name: string; onPress: () => void }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuItemContent}>
      <Ionicons name={icon} size={22} color="#94A3B8" />
      <Text style={styles.menuItemText}>{name}</Text>
    </View>
    <Ionicons name="chevron-forward-outline" size={22} color="#94A3B8" />
  </TouchableOpacity>
);

export default function ProfileScreen(): JSX.Element {
  const router = useRouter();

  const handleLogout = () => {
    console.log("User logged out");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <View style={styles.header}>
          <Image
            source={require('../../assets/images/profile.png')}
            style={styles.avatar}
          />
          <Text style={styles.name}>Arsh Pathan</Text>
          <Text style={styles.email}>mail.arsh.pathan@gmail.com</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Details</Text>
          <View style={styles.detailsContainer}>
            <View style={styles.detailItem}>
              <Ionicons name="id-card-outline" size={20} color="#94A3B8" />
              <Text style={styles.detailText}>Student ID: 64</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="school-outline" size={20} color="#94A3B8" />
              <Text style={styles.detailText}>Major: Computer Science</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="calendar-outline" size={20} color="#94A3B8" />
              <Text style={styles.detailText}>Joined: 7/8/2025</Text>
            </View>
          </View>
        </View>


        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <ProfileMenuItem icon="person-outline" name="Edit Profile" onPress={() => {}} />
          <ProfileMenuItem icon="notifications-outline" name="Notifications" onPress={() => {}} />
          <ProfileMenuItem icon="lock-closed-outline" name="Privacy & Security" onPress={() => {}} />
          <ProfileMenuItem icon="help-circle-outline" name="Help & Support" onPress={() => {}} />
        </View>

        <TouchableOpacity style={[styles.btn, styles.logoutBtn]} onPress={handleLogout}>
          <Text style={styles.btnText}>Logout</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#818CF8',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: "#fff",
  },
  email: {
    fontSize: 16,
    color: '#94A3B8',
    marginTop: 4,
  },
  section: {
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E2E8F0',
    marginBottom: 15,
  },
  detailsContainer: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 15,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  detailText: {
    color: '#CBD5E1',
    fontSize: 16,
    marginLeft: 15,
  },
  menuItem: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 18,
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
  btn: {
    width: "100%",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
  },
  logoutBtn: {
    backgroundColor: '#be123c',
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});