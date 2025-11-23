import { useRouter } from "expo-router/build/index";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';

export default function RoleSelectScreen() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher' | null>(null);

  const handleContinue = () => {
    if (!selectedRole) {
      Alert.alert("Error", "Please select your role to continue.");
      return;
    }

    if (selectedRole === 'student') {
      router.replace('../(tabs)/dashboard');
    } else {
      router.replace('../(teacher-tabs)/teacher-dashboard');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerContainer}>
          <Ionicons name="school" size={60} color="#818CF8" style={styles.icon} />
          <Text style={styles.title}>Select Your Role</Text>
          <Text style={styles.subtitle}>Choose how you'll use AureX</Text>
        </View>

        <View style={styles.rolesContainer}>
          <TouchableOpacity 
            style={[
              styles.roleCard,
              selectedRole === 'student' && styles.roleCardSelected
            ]}
            onPress={() => setSelectedRole('student')}
          >
            <View style={[styles.roleIconContainer, selectedRole === 'student' && styles.roleIconContainerActive]}>
              <Ionicons name="person-outline" size={40} color={selectedRole === 'student' ? '#818CF8' : '#94A3B8'} />
            </View>
            <Text style={[styles.roleTitle, selectedRole === 'student' && styles.roleTitleActive]}>Student</Text>
            <Text style={styles.roleDescription}>Access your classes, attendance, and assignments</Text>
            {selectedRole === 'student' && (
              <View style={styles.checkmark}>
                <Ionicons name="checkmark-circle" size={28} color="#34D399" />
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={[
              styles.roleCard,
              selectedRole === 'teacher' && styles.roleCardSelected
            ]}
            onPress={() => setSelectedRole('teacher')}
          >
            <View style={[styles.roleIconContainer, selectedRole === 'teacher' && styles.roleIconContainerActive]}>
              <Ionicons name="briefcase-outline" size={40} color={selectedRole === 'teacher' ? '#818CF8' : '#94A3B8'} />
            </View>
            <Text style={[styles.roleTitle, selectedRole === 'teacher' && styles.roleTitleActive]}>Teacher</Text>
            <Text style={styles.roleDescription}>Manage your classes and student progress</Text>
            {selectedRole === 'teacher' && (
              <View style={styles.checkmark}>
                <Ionicons name="checkmark-circle" size={28} color="#34D399" />
              </View>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleContinue}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 30,
    justifyContent: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#E2E8F0",
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
  },
  rolesContainer: {
    marginBottom: 40,
    gap: 20,
  },
  roleCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 24,
    borderWidth: 2,
    borderColor: '#334155',
    alignItems: 'center',
    position: 'relative',
  },
  roleCardSelected: {
    borderColor: '#818CF8',
    backgroundColor: '#1E293B',
  },
  roleIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  roleIconContainerActive: {
    backgroundColor: '#0F172A',
    borderWidth: 2,
    borderColor: '#818CF8',
  },
  roleTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#CBD5E1',
    marginBottom: 8,
  },
  roleTitleActive: {
    color: '#E2E8F0',
  },
  roleDescription: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  button: {
    backgroundColor: '#818CF8',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backText: {
    color: '#94A3B8',
    textAlign: 'center',
    fontSize: 16,
  },
});
