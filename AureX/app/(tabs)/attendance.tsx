import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, TextInput, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import QRCode from 'react-native-qrcode-svg';
import { Ionicons } from '@expo/vector-icons';

const MOCK_STUDENTS = [
  { id: '101', name: 'Alice Johnson', bench: 'A1', status: 'absent' },
  { id: '102', name: 'Bob Williams', bench: 'A2', status: 'absent' },
  { id: '103', name: 'Charlie Brown', bench: 'A3', status: 'absent' },
  { id: '104', name: 'Diana Miller', bench: 'B1', status: 'absent' },
  { id: '105', name: 'Edward Davis', bench: 'B2', status: 'absent' },
];

const REFRESH_INTERVAL_SECONDS = 5;

interface ClassInfo {
  subject: string;
  room: string;
  time: string;
}

const ClassInfoForm = ({ onSessionStart }: { onSessionStart: (info: ClassInfo) => void }) => {
  const [subject, setSubject] = useState('');
  const [room, setRoom] = useState('');
  const [time, setTime] = useState('');

  const handleStart = () => {
    if (!subject || !room || !time) {
      Alert.alert('Missing Information', 'Please fill in all class details to start the session.');
      return;
    }
    onSessionStart({ subject, room, time });
  };

  return (
    <View style={formStyles.formContainer}>
      <Text style={formStyles.formTitle}>Set Up New Session</Text>
      <Text style={formStyles.formSubtitle}>Enter the details for today&#39;s class.</Text>
      <View style={formStyles.inputContainer}><Ionicons name="book-outline" size={22} color="#94A3B8" style={formStyles.inputIcon} /><TextInput style={formStyles.input} placeholder="Subject Name (e.g., Physics 101)" placeholderTextColor="#94A3B8" value={subject} onChangeText={setSubject} /></View>
      <View style={formStyles.inputContainer}><Ionicons name="location-outline" size={22} color="#94A3B8" style={formStyles.inputIcon} /><TextInput style={formStyles.input} placeholder="Room / Bench Number" placeholderTextColor="#94A3B8" value={room} onChangeText={setRoom} /></View>
      <View style={formStyles.inputContainer}><Ionicons name="time-outline" size={22} color="#94A3B8" style={formStyles.inputIcon} /><TextInput style={formStyles.input} placeholder="Class Time (e.g., 10:00 AM)" placeholderTextColor="#94A3B8" value={time} onChangeText={setTime} /></View>
      <TouchableOpacity style={formStyles.startButton} onPress={handleStart}><Text style={formStyles.startButtonText}>Start Session</Text></TouchableOpacity>
    </View>
  );
};

export default function TeacherDemoDashboard() {
  const [sessionInfo, setSessionInfo] = useState<ClassInfo | null>(null);
  const [viewMode, setViewMode] = useState<'qr' | 'manual'>('qr');
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [qrCodeData, setQrCodeData] = useState('');
  const [countdown, setCountdown] = useState(REFRESH_INTERVAL_SECONDS);

  useEffect(() => {
    const generateNewQrCode = () => {
      if (!sessionInfo) return;
      const newData = JSON.stringify({
        subject: sessionInfo.subject,
        room: sessionInfo.room,
        time: sessionInfo.time,
        timestamp: Date.now(),
      });
      setQrCodeData(newData);
      setCountdown(REFRESH_INTERVAL_SECONDS);
    };

    let qrInterval: ReturnType<typeof setInterval>;
    let countdownInterval: ReturnType<typeof setInterval>;

    if (viewMode === 'qr' && sessionInfo) {
      generateNewQrCode();
      qrInterval = setInterval(generateNewQrCode, REFRESH_INTERVAL_SECONDS * 1000);
      countdownInterval = setInterval(() => {
        setCountdown(prev => (prev > 1 ? prev - 1 : REFRESH_INTERVAL_SECONDS));
      }, 1000);
    }

    return () => {
      clearInterval(qrInterval);
      clearInterval(countdownInterval);
    };
  }, [viewMode, sessionInfo]);

  const handleMarkAttendance = (studentId: string, newStatus: 'present' | 'absent') => {
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId ? { ...student, status: newStatus } : student
      )
    );
  };

  const handleSessionStart = (info: ClassInfo) => {
    setSessionInfo(info);
    setStudents(MOCK_STUDENTS.map(s => ({ ...s, status: 'absent' })));
  };

  const handleEndSession = () => {
    setSessionInfo(null);
  };

  const presentCount = students.filter(s => s.status === 'present').length;
  const absentCount = students.length - presentCount;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {!sessionInfo ? (
          <ClassInfoForm onSessionStart={handleSessionStart} />
        ) : (
          <>
            <View style={styles.header}><Text style={styles.title}>Attendance Dashboard</Text><Text style={styles.subtitle}>{`Class: ${sessionInfo.subject} | ${sessionInfo.room} at ${sessionInfo.time}`}</Text></View>
            <View style={styles.toggleContainer}><TouchableOpacity style={[styles.toggleButton, viewMode === 'qr' && styles.toggleButtonActive]} onPress={() => setViewMode('qr')}><Ionicons name="qr-code-outline" size={20} color={viewMode === 'qr' ? '#FFF' : '#94A3B8'} /><Text style={[styles.toggleText, viewMode === 'qr' && styles.toggleTextActive]}>QR Code</Text></TouchableOpacity><TouchableOpacity style={[styles.toggleButton, viewMode === 'manual' && styles.toggleButtonActive]} onPress={() => setViewMode('manual')}><Ionicons name="list-outline" size={20} color={viewMode === 'manual' ? '#FFF' : '#94A3B8'} /><Text style={[styles.toggleText, viewMode === 'manual' && styles.toggleTextActive]}>Go Manual</Text></TouchableOpacity></View>
            {viewMode === 'qr' ? (<View style={styles.qrView}><View style={styles.qrContainer}>{qrCodeData ? <QRCode value={qrCodeData} size={250} backgroundColor="white" color="#0F172A" /> : null}</View><Text style={styles.instructionText}>Students: Scan this code to mark your attendance.</Text><Text style={styles.countdownText}>Refreshing in {countdown}s...</Text></View>) : (<View style={styles.manualView}><View style={styles.summaryContainer}><Text style={styles.summaryText}>Present: {presentCount}</Text><Text style={styles.summaryText}>Absent: {absentCount}</Text></View>{students.map((item) => (<View key={item.id} style={[styles.studentItem, item.status === 'present' ? styles.presentItem : styles.absentItem]}><View><Text style={styles.studentName}>{item.name}</Text><Text style={styles.benchText}>Bench: {item.bench}</Text></View><View style={styles.actionButtons}><TouchableOpacity style={[styles.statusButton, item.status === 'present' && styles.presentButtonActive]} onPress={() => handleMarkAttendance(item.id, 'present')}><Text style={styles.statusButtonText}>Present</Text></TouchableOpacity><TouchableOpacity style={[styles.statusButton, item.status === 'absent' && styles.absentButtonActive]} onPress={() => handleMarkAttendance(item.id, 'absent')}><Text style={styles.statusButtonText}>Absent</Text></TouchableOpacity></View></View>))}</View>)}
            <TouchableOpacity style={styles.endSessionButton} onPress={handleEndSession}><Ionicons name="stop-circle-outline" size={20} color="#F472B6" /><Text style={styles.endSessionButtonText}>End Session</Text></TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// STYLES
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F172A" },
  scrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: "center", padding: 20 },
  header: { alignItems: 'center', marginBottom: 25 },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 5, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#94A3B8', textAlign: 'center' },
  toggleContainer: { flexDirection: 'row', backgroundColor: '#1E293B', borderRadius: 12, padding: 5, marginBottom: 30 },
  toggleButton: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 25, borderRadius: 8 },
  toggleButtonActive: { backgroundColor: '#818CF8' },
  toggleText: { color: '#94A3B8', marginLeft: 8, fontWeight: '600' },
  toggleTextActive: { color: '#FFF' },
  qrView: { width: '100%', alignItems: 'center' },
  qrContainer: { padding: 20, backgroundColor: 'white', borderRadius: 20, marginBottom: 20 },
  instructionText: { fontSize: 14, color: '#94A3B8', textAlign: 'center' },
  countdownText: { fontSize: 15, color: '#818CF8', fontWeight: 'bold', marginTop: 15 },
  manualView: { width: '100%', maxWidth: 500 },
  summaryContainer: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#1E293B', padding: 10, borderRadius: 8, marginBottom: 20 },
  summaryText: { color: '#E2E8F0', fontSize: 16, fontWeight: 'bold' },
  studentItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1 },
  presentItem: { backgroundColor: 'rgba(52, 211, 153, 0.1)', borderColor: '#34D399' },
  absentItem: { backgroundColor: 'rgba(244, 114, 182, 0.1)', borderColor: '#1E293B' },
  studentName: { color: '#CBD5E1', fontSize: 16, fontWeight: 'bold' },
  benchText: { color: '#94A3B8', fontSize: 14 },
  actionButtons: { flexDirection: 'row' },
  statusButton: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6, marginHorizontal: 5 },
  statusButtonText: { color: '#FFF', fontWeight: '500' },
  presentButtonActive: { backgroundColor: '#34D399' },
  absentButtonActive: { backgroundColor: '#F472B6' },
  endSessionButton: { flexDirection: 'row', alignItems: 'center', marginTop: 30, paddingVertical: 10, paddingHorizontal: 20, backgroundColor: 'rgba(244, 114, 182, 0.1)', borderRadius: 12 },
  endSessionButtonText: { color: '#F472B6', marginLeft: 10, fontWeight: 'bold' },
});

const formStyles = StyleSheet.create({
  formContainer: { width: '100%', maxWidth: 500, alignItems: 'center', backgroundColor: '#1E293B', padding: 25, borderRadius: 16 },
  formTitle: { fontSize: 22, fontWeight: 'bold', color: '#FFF', marginBottom: 8 },
  formSubtitle: { fontSize: 15, color: '#94A3B8', marginBottom: 25, textAlign: 'center' },
  inputContainer: { backgroundColor: '#0F172A', borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 15, paddingHorizontal: 15, width: '100%' },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, color: '#CBD5E1', fontSize: 16, paddingVertical: 15 },
  startButton: { backgroundColor: '#818CF8', borderRadius: 12, paddingVertical: 18, alignItems: 'center', marginTop: 10, width: '100%' },
  startButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});