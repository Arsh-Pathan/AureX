import { useRouter } from "expo-router/build/index";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, TextInput, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<'student'|'teacher'>('student');

  const handleLogin = async () => {
    // if (!email || !password) {
    //   Alert.alert("Error", "Please fill in all fields.");
    //   return;
    // }

    if (role === 'student') {
      router.replace('../(tabs)/dashboard');
    } else {
      router.replace('../(teacher-tabs)/teacher-dashboard');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>

        <View style={styles.roleSelector}>
          <TouchableOpacity style={[styles.roleButton, role === 'student' && styles.roleButtonActive]} onPress={() => setRole('student')}>
            <Text style={[styles.roleText, role === 'student' && styles.roleTextActive]}>Student</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.roleButton, role === 'teacher' && styles.roleButtonActive]} onPress={() => setRole('teacher')}>
            <Text style={[styles.roleText, role === 'teacher' && styles.roleTextActive]}>Teacher</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={22} color="#94A3B8" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={22} color="#94A3B8" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#94A3B8"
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    marginBottom: 30,
    textAlign: 'center',
  },
  roleSelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  roleButton: {
    backgroundColor: '#1E293B',
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  roleButtonActive: {
    backgroundColor: '#818CF8',
  },
  roleText: {
    color: '#CBD5E1',
    textAlign: 'center',
    fontSize: 16,
  },
  roleTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  inputContainer: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#CBD5E1',
    fontSize: 16,
    paddingVertical: 15,
  },
  button: {
    backgroundColor: '#818CF8',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  linkText: {
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 20,
  },
});