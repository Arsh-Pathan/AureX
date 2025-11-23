import { useRouter } from "expo-router";
import React, { useState, useEffect } from "react";
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";
import * as LocalAuthentication from "expo-local-authentication";

interface ScannedData {
    subject: string;
    room: string;
    time: string;
    timestamp: number;
}

export default function StudentScanner() {
    const router = useRouter();
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const [loading, setLoading] = useState(false);
    const [scannedData, setScannedData] = useState<ScannedData | null>(null);

    useEffect(() => {
        if (permission && !permission.granted) {
            requestPermission();
        }
    }, [permission]);



    const handleBarCodeScanned = async (scan: any) => {
        if (scanned) return;
        const raw = scan?.data ?? scan?.raw;
        if (!raw) return;

        setScanned(true);

        try {
            const parsed: ScannedData = JSON.parse(raw);

            if (!parsed.subject || !parsed.room || !parsed.time)
                throw new Error("Invalid QR");

            setScannedData(parsed);

            await confirmBiometric(parsed);

        } catch (e) {
            setScanned(false);
            Alert.alert("Invalid QR", "This QR does not contain attendance data.");
        }
    };

    const confirmBiometric = async (data: ScannedData) => {
        try {
            const res = await LocalAuthentication.authenticateAsync({
                promptMessage: "Confirm Attendance",
                fallbackLabel: "Use PIN",
            });

            if (!res.success) {
                setScanned(false);
                return Alert.alert("Authentication Failed", "Try again.");
            }

            await submitAttendance(data);
        } catch {
            Alert.alert("Error", "Something went wrong.");
        }
    };

    const submitAttendance = async (data: ScannedData) => {
        try {
            setLoading(true);

            await new Promise((r) => setTimeout(r, 1500));

            setLoading(false);

        } catch (err) {
            setLoading(false);
            setScanned(false);
            setScannedData(null);

            Alert.alert("Failed", "Server error. Try again.");
        }
    };

    const handleDone = () => {
        router.replace("/(tabs)/dashboard");
    };

    if (!permission) return <View />;

    if (!permission.granted) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.content}>
                    <Ionicons name="camera-outline" size={60} color="#94A3B8" />
                    <Text style={styles.title}>Camera Access Required</Text>

                    <TouchableOpacity style={styles.btn} onPress={requestPermission}>
                        <Text style={styles.btnText}>Grant Permission</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    if (scannedData && !loading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.content}>
                    <Ionicons
                        name="checkmark-circle-outline"
                        size={100}
                        color="#34D399"
                    />
                    <Text style={styles.title}>Attendance Marked!</Text>

                    <View style={styles.detailsContainer}>
                        <Text style={styles.detailItem}>Subject: {scannedData.subject}</Text>
                        <Text style={styles.detailItem}>Room: {scannedData.room}</Text>
                        <Text style={styles.detailItem}>Time: {scannedData.time}</Text>
                    </View>

                    <TouchableOpacity style={styles.btn} onPress={handleDone}>
                        <Text style={styles.btnText}>Done</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.content}>
                    <Ionicons name="time-outline" size={70} color="#818CF8" />
                    <Text style={styles.title}>Marking Attendance...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Scan Attendance QR</Text>

                <View style={styles.cameraContainer}>
                    <CameraView
                        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                        style={styles.camera}
                        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
                    />
                </View>

                <TouchableOpacity onPress={handleDone} style={{ marginTop: 20 }}>
                    <Text style={{ color: "#94A3B8", fontSize: 16 }}>Cancel</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    lockContainer: {
        flex: 1,
        backgroundColor: "#0F172A",
        justifyContent: "center",
        alignItems: "center",
    },
    lockTitle: { color: "white", fontSize: 28, fontWeight: "bold", marginTop: 15 },
    lockSubtitle: { color: "#94A3B8", fontSize: 16, marginTop: 5 },
    lockBtn: {
        marginTop: 30,
        backgroundColor: "#818CF8",
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 12,
    },
    lockBtnText: { color: "white", fontSize: 18, fontWeight: "600" },

    container: { flex: 1, backgroundColor: "#0F172A" },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 10,
        textAlign: "center",
    },
    btn: {
        width: "80%",
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: "center",
        backgroundColor: "#818CF8",
        marginTop: 30,
    },
    btnText: { color: "white", fontWeight: "bold", fontSize: 16 },

    cameraContainer: {
        width: 300,
        height: 300,
        borderRadius: 20,
        overflow: "hidden",
        borderWidth: 2,
        borderColor: "#818CF8",
    },
    camera: { flex: 1, width: "100%", height: "100%" },

    detailsContainer: {
        backgroundColor: "#1E293B",
        borderRadius: 12,
        padding: 20,
        width: "100%",
        maxWidth: 350,
        alignItems: "center",
    },
    detailItem: { color: "#CBD5E1", fontSize: 16, paddingVertical: 5 },
});
