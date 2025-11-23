import { useRouter } from "expo-router/build/index";
import React, { JSX } from "react";
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function LandingScreen(): JSX.Element {
    const router = useRouter();

    const goToDashboard = () => {
        router.push('../(auth)/login');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Ionicons name="school" size={48} color="#818CF8" />
                <Text style={styles.headerText}>AureX</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.illustration}>
                    <Ionicons name="reader-outline" size={150} color="#475569" style={{ transform: [{ rotate: '-10deg' }] }} />
                </View>

                <Text style={styles.title}>Welcome to AureX</Text>

                <Text style={styles.subtitle}>
                    Your all-in-one platform for seamless learning and tracking.
                </Text>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.btn} onPress={goToDashboard}>
                    <Text style={styles.btnText}>Get Started</Text>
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 35,
        paddingHorizontal: 15,
    },
    headerText: {
        color: '#E2E8F0',
        fontSize: 26,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 30,
    },
    illustration: {
        marginBottom: 40,
    },
    title: {
        fontSize: 34,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 15,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        color: '#94A3B8',
        textAlign: 'center',
        lineHeight: 25,
    },
    footer: {
        padding: 20,
        paddingBottom: 40,
    },
    btn: {
        width: "100%",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        backgroundColor: "#818CF8",
    },
    btnText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 18,
    },
});