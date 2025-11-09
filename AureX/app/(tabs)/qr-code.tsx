import { useRouter } from "expo-router";
import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';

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
  const [scannedData, setScannedData] = useState<ScannedData | null>(null);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    setScanned(true);
    try {
      const parsedData: ScannedData = JSON.parse(data);
      if (parsedData.subject && parsedData.room && parsedData.time) {
        setScannedData(parsedData);
      } else {
        throw new Error("Missing required data in QR code.");
      }
    } catch (error) {
      Alert.alert(
        "Invalid QR Code",
        "This QR code is not valid for attendance.",
        [{ text: "Scan Again", onPress: () => setScanned(false) }]
      );
    }
  };

  const handleDone = () => {
    router.replace('/(tabs)/dashboard'); 
  };

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}><Ionicons name="camera-outline" size={60} color="#94A3B8" /><Text style={styles.title}>Camera Access Required</Text><Text style={styles.subtitle}>To mark your attendance, we need permission to access your camera.</Text><TouchableOpacity style={styles.btn} onPress={requestPermission}><Text style={styles.btnText}>Grant Permission</Text></TouchableOpacity></View>
      </SafeAreaView>
    );
  }

  if (scannedData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
            <Ionicons name="checkmark-circle-outline" size={100} color="#34D399" />
            <Text style={styles.title}>Attendance Marked!</Text>
            <Text style={styles.subtitle}>You have successfully checked in.</Text>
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Scan Attendance QR</Text>
        <Text style={styles.subtitle}>Point your camera at the QR code displayed by your teacher.</Text>
        <View style={styles.cameraContainer}>
          <CameraView onBarcodeScanned={scanned ? undefined : handleBarCodeScanned} style={styles.camera} />
          <View style={styles.cameraOverlay}><View style={styles.overlayCornerTopLeft} /><View style={styles.overlayCornerTopRight} /><View style={styles.overlayCornerBottomLeft} /><View style={styles.overlayCornerBottomRight} /></View>
        </View>
        <TouchableOpacity onPress={handleDone} style={{ marginTop: 20 }}><Text style={{ color: '#94A3B8', fontSize: 16 }}>Cancel</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F172A" },
  content: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#fff", marginBottom: 10, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#94A3B8', marginBottom: 30, textAlign: 'center' },
  cameraContainer: { width: 300, height: 300, borderRadius: 20, overflow: 'hidden', borderWidth: 2, borderColor: '#818CF8', position: 'relative' },
  camera: { flex: 1 },
  btn: { width: '80%', paddingVertical: 15, borderRadius: 12, alignItems: "center", backgroundColor: "#818CF8", marginTop: 30 },
  btnText: { color: "white", fontWeight: "bold", fontSize: 16 },
  cameraOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  overlayCornerTopLeft: { position: 'absolute', top: 20, left: 20, width: 30, height: 30, borderTopWidth: 4, borderLeftWidth: 4, borderColor: '#fff' },
  overlayCornerTopRight: { position: 'absolute', top: 20, right: 20, width: 30, height: 30, borderTopWidth: 4, borderRightWidth: 4, borderColor: '#fff' },
  overlayCornerBottomLeft: { position: 'absolute', bottom: 20, left: 20, width: 30, height: 30, borderBottomWidth: 4, borderLeftWidth: 4, borderColor: '#fff' },
  overlayCornerBottomRight: { position: 'absolute', bottom: 20, right: 20, width: 30, height: 30, borderBottomWidth: 4, borderRightWidth: 4, borderColor: '#fff' },
  detailsContainer: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
  },
  detailItem: {
    color: '#CBD5E1',
    fontSize: 16,
    paddingVertical: 5,
  }
});