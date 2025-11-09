import { useRouter } from "expo-router";
import React, { useState } from "react";
import { 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput, 
  Alert, 
  ScrollView,
  KeyboardAvoidingView,
  Platform 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [institution, setInstitution] = useState("");
  const [role, setRole] = useState("student");

  const handleRegister = async () => {
    if (!email || !password || !fullName || !institution || !role) {
      Alert.alert("Error", "Please fill in all required fields.");
      return;
    }
    
    router.replace('../(tabs)/dashboard');

    // try {
    //   const response = await fetch("http://localhost:3000/register", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({ email, password, fullName, phoneNumber, institution, role }),
    //   });

    //   const result = await response.json();

    //   if (response.ok && typeof result !== 'string') {
    //     router.replace('../(tabs)/dashboard');
    //   } else {
    //     Alert.alert("Registration Failed", result);
    //   }
    // } catch (error) {
    //   console.error("Registration error:", error);
    //   router.push('/server-down');
    // }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join us and get started</Text>

          <View style={styles.formContainer}>
            <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#94A3B8" value={fullName} onChangeText={setFullName} />
            <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#94A3B8" keyboardType="email-address" value={email} onChangeText={setEmail} />
            <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#94A3B8" secureTextEntry value={password} onChangeText={setPassword} />
            <TextInput style={styles.input} placeholder="Phone Number (Optional)" placeholderTextColor="#94A3B8" keyboardType="phone-pad" value={phoneNumber} onChangeText={setPhoneNumber} />
            <TextInput style={styles.input} placeholder="Institution" placeholderTextColor="#94A3B8" value={institution} onChangeText={setInstitution} />
          </View>

          <View style={styles.roleSelector}>
            <TouchableOpacity style={[styles.roleButton, role === 'student' && styles.roleButtonActive]} onPress={() => setRole('student')}>
              <Text style={[styles.roleText, role === 'student' && styles.roleTextActive]}>Student</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.roleButton, role === 'teacher' && styles.roleButtonActive]} onPress={() => setRole('teacher')}>
              <Text style={[styles.roleText, role === 'teacher' && styles.roleTextActive]}>Teacher</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/login')}>
            <Text style={styles.linkText}>Already have an account? Login</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  scrollContent: {
    flexGrow: 1, 
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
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
  formContainer: {
    width: '100%',
  },
  input: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    color: '#CBD5E1',
    fontSize: 16,
    padding: 15,
    marginBottom: 15,
  },
  roleSelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  roleButton: {
    backgroundColor: '#1E293B',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  roleButtonActive: {
    backgroundColor: '#818CF8',
  },
  roleText: {
    color: '#CBD5E1',
    fontSize: 16,
  },
  roleTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#818CF8',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 10,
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