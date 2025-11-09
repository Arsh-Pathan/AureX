import React, { useState, useEffect } from "react";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Alert, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PieChart } from "react-native-gifted-charts";
import { Ionicons } from '@expo/vector-icons';
import { useTheme, Theme } from '../../theme/ThemeContext';
import { useRouter } from "expo-router";

// --- Type Definitions for Data ---
interface AttendanceItem {
    subject: string;
    attended: number;
    total: number;
    color: string;
}

interface TimetableItem {
    time: string;
    subject: string;
    location: string;
    isCurrent: boolean;
}

interface DeadlineItem {
    id: string;
    title: string;
    dueDate: string;
}

// Mock Data
const STUDENT_INFO = { name: "Alex" };

const ATTENDANCE_DATA: AttendanceItem[] = [
    { subject: 'Physics', attended: 18, total: 20, color: '#36A2EB' },
    { subject: 'Maths-I', attended: 16, total: 22, color: '#FF6384' },
    { subject: 'EM', attended: 15, total: 15, color: '#4BC0C0' },
    { subject: 'BEE', attended: 22, total: 24, color: '#FF9F40' },
    { subject: 'FPL-II', attended: 9, total: 12, color: '#9966FF' },
];

const RAW_TIMETABLE: Omit<TimetableItem, 'isCurrent'>[] = [
    { time: '09:00', subject: 'Physics', location: 'Room 301' },
    { time: '10:00', subject: 'Mathematics-I', location: 'Room 205' },
    { time: '11:00', subject: 'BEE Lab', location: 'Lab 02' },
    { time: '13:00', subject: 'FPL-II', location: 'Room 108' },
];

const UPCOMING_DEADLINES: DeadlineItem[] = [
    { id: '1', title: 'Thermodynamics Problem Set', dueDate: 'in 2 days' },
    { id: '2', title: 'Quiz 2 on Derivatives', dueDate: 'in 5 days' },
];

// Helper to convert HH:MM to minutes since midnight
const timeToMinutes = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};

// Function to simulate notification check
const checkLectureNotification = (timetable: TimetableItem[]) => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const nextClass = timetable.find(item => timeToMinutes(item.time) > currentMinutes);

    if (nextClass) {
        const timeUntilClass = timeToMinutes(nextClass.time) - currentMinutes;

        // Simulating a notification for a lecture starting in the next 10-20 minutes
        if (timeUntilClass > 10 && timeUntilClass <= 20) {
            // In a real app, use expo-notifications.scheduleNotificationAsync here.
            Alert.alert(
                "Lecture Comming Up!",
                `${nextClass.subject} is starting in ${timeUntilClass} minutes at ${nextClass.location}.`
            );
        }
    }
};

const StudentDashboard: React.FC = () => {
    const { theme } = useTheme();
    const router = useRouter();
    const [liveTimetable, setLiveTimetable] = useState<TimetableItem[]>(
        RAW_TIMETABLE.map(item => ({ ...item, isCurrent: false }))
    );

    useEffect(() => {
        const updateLiveSchedule = () => {
            const now = new Date();
            const currentMinutes = now.getHours() * 60 + now.getMinutes();

            const updatedTimetable: TimetableItem[] = RAW_TIMETABLE.map(item => {
                const classStartMinutes = timeToMinutes(item.time);
                // Assuming each class is 60 minutes for this simple example
                const classEndMinutes = classStartMinutes + 60;

                const isCurrent = currentMinutes >= classStartMinutes && currentMinutes < classEndMinutes;
                return {
                    ...item,
                    isCurrent: isCurrent,
                };
            });

            setLiveTimetable(updatedTimetable);
            checkLectureNotification(updatedTimetable);
        };

        updateLiveSchedule(); // Initial check
        const intervalId = setInterval(updateLiveSchedule, 60000); // Update every minute

        return () => clearInterval(intervalId);
    }, []);

    const styles = getStyles(theme);

    const nextClass = liveTimetable.find(c => timeToMinutes(c.time) > timeToMinutes(new Date().toTimeString().slice(0, 5))) || liveTimetable.find(c => c.isCurrent) || liveTimetable[0];

    const getStatus = (percentage: number) => {
        if (percentage >= 75) return { text: 'On Track', color: theme.colors.success };
        if (percentage >= 60) return { text: 'At Risk', color: '#FBBF24' };
        return { text: 'Low', color: theme.colors.danger };
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* --- HEADER --- */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>Welcome back,</Text>
                        <Text style={styles.titleName}>{STUDENT_INFO.name}!</Text>
                    </View>
                    <TouchableOpacity style={styles.profileIcon} onPress={() => router.push('/(tabs)/profile')}>
                        <Ionicons name="person-outline" size={28} color={theme.colors.text} />
                    </TouchableOpacity>
                </View>

                {/* --- UP NEXT CARD (REAL-TIME) --- */}
                {nextClass && (
                    <TouchableOpacity style={styles.upNextCard}>
                        <View>
                            <Text style={styles.upNextTitle}>{nextClass.isCurrent ? 'Happening Now' : 'Up Next'}</Text>
                            <Text style={styles.upNextSubject}>{nextClass.subject}</Text>
                            <Text style={styles.upNextLocation}>{nextClass.location}</Text>
                        </View>
                        <View style={styles.upNextTimeContainer}>
                            <Ionicons name="time-outline" size={24} color={theme.colors.background} />
                            <Text style={styles.upNextTime}>{nextClass.time}</Text>
                        </View>
                    </TouchableOpacity>
                )}


                {/* --- ATTENDANCE: MULTIPLE PIE CHARTS --- */}
                <Text style={styles.sectionTitle}>Your Attendance</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScrollView}>
                    {ATTENDANCE_DATA.map((item, index) => {
                        const percentage = Math.round((item.attended / item.total) * 100);
                        const status = getStatus(percentage);
                        const pieData = [
                            { value: item.attended, color: item.color },
                            { value: item.total - item.attended, color: theme.colors.border }
                        ];
                        return (
                            <View style={styles.attendanceCard} key={index}>
                                <PieChart
                                    data={pieData}
                                    donut
                                    radius={35}
                                    innerRadius={25}
                                    innerCircleColor={theme.colors.card}
                                    centerLabelComponent={() => <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: 'bold' }}>{percentage}%</Text>}
                                />
                                <Text style={styles.attendanceSubject}>{item.subject}</Text>
                                <Text style={styles.attendanceDetail}>{item.attended} / {item.total} classes</Text>
                                <View style={[styles.statusBadge, { backgroundColor: `${status.color}30` }]}>
                                    <Text style={[styles.statusText, { color: status.color }]}>{status.text}</Text>
                                </View>
                            </View>
                        );
                    })}
                </ScrollView>

                {/* --- DASHBOARD GRID --- */}
                <View style={styles.gridContainer}>
                    {/* --- Today's Schedule (Updated) --- */}
                    <View style={[styles.gridItem, styles.gridItemLarge]}>
                        <Text style={styles.gridTitle}>Today's Live Schedule</Text>
                        {liveTimetable.map((item, index) => (
                            <View style={[styles.scheduleItem, index === liveTimetable.length - 1 && { borderBottomWidth: 0 }]} key={item.subject}>
                                <View style={[styles.scheduleTimeContainer, item.isCurrent && styles.scheduleTimeContainerCurrent]}>
                                    <Text style={[styles.scheduleTime, item.isCurrent && {color: theme.colors.card}]}>{item.time}</Text>
                                </View>
                                <View style={styles.scheduleDetails}>
                                    <Text style={[styles.scheduleSubject, {color: theme.colors.text}]}>{item.subject}</Text>
                                    <Text style={[styles.scheduleLocation, {color: theme.colors.secondaryText}]}>{item.location}</Text>
                                </View>
                            </View>
                        ))}
                    </View>

                    {/* --- Upcoming Deadlines --- */}
                    <View style={styles.gridItem}>
                        <Text style={styles.gridTitle}>Deadlines</Text>
                        {UPCOMING_DEADLINES.map(item => (
                            <View style={styles.deadlineItem} key={item.id}>
                                <Ionicons name="document-text-outline" size={20} color="#FBBF24" />
                                <View style={{flex: 1, marginLeft: 12}}>
                                    <Text style={styles.deadlineTitle} numberOfLines={1}>{item.title}</Text>
                                    <Text style={styles.deadlineDate}>{item.dueDate}</Text>
                                </View>
                            </View>
                        ))}
                    </View>

                    {/* --- Syllabus Quick Links --- */}
                    <View style={styles.gridItem}>
                        <Text style={styles.gridTitle}>Resources</Text>
                        <TouchableOpacity style={[styles.syllabusItem, {backgroundColor: theme.colors.border}]}><Text style={styles.syllabusText}>View All Syllabus</Text></TouchableOpacity>
                        <TouchableOpacity style={[styles.syllabusItem, {backgroundColor: theme.colors.border}]}><Text style={styles.syllabusText}>Download Notes</Text></TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const getStyles = (theme: Theme) => StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    scrollContent: { padding: 20, paddingBottom: 50 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25, marginTop: 10 },
    title: { fontSize: 24, fontWeight: "600", color: theme.colors.secondaryText },
    titleName: { fontSize: 26, fontWeight: 'bold', color: theme.colors.text },
    profileIcon: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.card, borderWidth: 1, borderColor: theme.colors.border },

    sectionTitle: { fontSize: 20, fontWeight: '600', color: theme.colors.text, marginBottom: 15, marginTop: 30 },

    upNextCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: theme.colors.primary, borderRadius: 16, padding: 20 },
    upNextTitle: { color: theme.iaDark ? '#E0E7FF' : '#FFF', fontSize: 14, fontWeight: 'bold' },
    upNextSubject: { color: 'white', fontSize: 22, fontWeight: 'bold', marginVertical: 4 },
    upNextLocation: { color: theme.iaDark ? '#E0E7FF' : '#FFF', fontSize: 14 },
    upNextTimeContainer: { alignItems: 'center', backgroundColor: 'white', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12 },
    upNextTime: { color: theme.iaDark ? '#E0E7FF' : '#FFF', fontSize: 16, fontWeight: 'bold', marginTop: 2 },

    horizontalScrollView: { marginHorizontal: -20, paddingHorizontal: 20 },
    attendanceCard: { width: 160, backgroundColor: theme.colors.card, borderRadius: 16, padding: 15, marginRight: 15, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
    attendanceSubject: { color: theme.colors.text, fontSize: 16, fontWeight: 'bold', marginTop: 15 },
    attendanceDetail: { color: theme.colors.secondaryText, fontSize: 13, marginTop: 4, marginBottom: 12 },
    statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
    statusText: { fontSize: 12, fontWeight: 'bold' },

    gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 30 },
    gridItem: { backgroundColor: theme.colors.card, borderRadius: 16, padding: 20, width: '48.5%', marginBottom: 15, borderWidth: 1, borderColor: theme.colors.border },
    gridItemLarge: { width: '100%' },
    gridTitle: { fontSize: 16, fontWeight: 'bold', color: theme.colors.text, marginBottom: 15 },

    scheduleItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
    scheduleTimeContainer: { width: '25%' },
    scheduleTimeContainerCurrent: { backgroundColor: theme.colors.primary, paddingVertical: 4, borderRadius: 8, alignItems: 'center' },
    scheduleTime: { color: theme.colors.secondaryText, fontSize: 13, fontWeight: 'bold' },
    scheduleDetails: { flex: 1, marginLeft: 15 },
    scheduleSubject: { color: theme.colors.text, fontSize: 15, fontWeight: 'bold' },
    scheduleLocation: { color: theme.colors.secondaryText, fontSize: 13, marginTop: 2 },

    deadlineItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    deadlineTitle: { color: theme.colors.text, fontSize: 14, fontWeight: '600' },
    deadlineDate: { color: theme.colors.secondaryText, fontSize: 12, marginTop: 3 },

    syllabusItem: { backgroundColor: theme.colors.border, borderRadius: 10, padding: 12, alignItems: 'center', marginBottom: 10 },
    syllabusText: { color: theme.colors.text, fontWeight: '600' },
});

export default StudentDashboard;