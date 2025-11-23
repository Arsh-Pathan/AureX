import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';

const STUDENT_INFO = { name: "Arsh Pathan" };

const TIMETABLE_DATA = [
    { time: '09:00', subject: 'Physics', location: 'Room 301', isCurrent: false },
    { time: '10:00', subject: 'Mathematics-I', location: 'Room 205', isCurrent: true },
    { time: '11:00', subject: 'BEE Lab', location: 'Lab 02', isCurrent: false },
    { time: '13:00', subject: 'FPL-II', location: 'Room 108', isCurrent: false },
];

const UPCOMING_DEADLINES = [
    { id: '1', title: 'Thermodynamics Problem Set', dueDate: 'in 2 days' },
    { id: '2', title: 'Quiz 2 on Derivatives', dueDate: 'in 5 days' },
];

export default function StudentDashboard() {
    const nextClass = TIMETABLE_DATA.find(c => c.isCurrent) || TIMETABLE_DATA[0];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>Welcome back,</Text>
                        <Text style={styles.titleName}>{STUDENT_INFO.name}!</Text>
                    </View>
                    <TouchableOpacity style={styles.profileIcon}>
                        <Ionicons name="person-outline" size={28} color="#E2E8F0" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.upNextCard}>
                    <View>
                        <Text style={styles.upNextTitle}>Up Next</Text>
                        <Text style={styles.upNextSubject}>{nextClass.subject}</Text>
                        <Text style={styles.upNextLocation}>{nextClass.location}</Text>
                    </View>
                    <View style={styles.upNextTimeContainer}>
                        <Ionicons name="time-outline" size={24} color="#0F172A" />
                        <Text style={styles.upNextTime}>{nextClass.time} AM</Text>
                    </View>
                </TouchableOpacity>

                <View style={styles.gridContainer}>
                    <View style={[styles.gridItem, styles.gridItemLarge]}>
                        <Text style={styles.gridTitle}>Today's Schedule</Text>
                        {TIMETABLE_DATA.map((item, index) => (
                            <View style={[styles.scheduleItem, index === TIMETABLE_DATA.length - 1 && { borderBottomWidth: 0 }]} key={item.subject}>
                                <View style={[styles.scheduleTimeContainer, item.isCurrent && styles.scheduleTimeContainerCurrent]}>
                                    <Text style={[styles.scheduleTime, item.isCurrent && {color: '#FFF'}]}>{item.time}</Text>
                                </View>
                                <View style={styles.scheduleDetails}>
                                    <Text style={[styles.scheduleSubject, item.isCurrent && {color: '#FFF'}]}>{item.subject}</Text>
                                    <Text style={[styles.scheduleLocation, item.isCurrent && {color: '#CBD5E1'}]}>{item.location}</Text>
                                </View>
                            </View>
                        ))}
                    </View>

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

                    <View style={styles.gridItem}>
                        <Text style={styles.gridTitle}>Resources</Text>
                        <TouchableOpacity style={styles.syllabusItem}><Text style={styles.syllabusText}>View All Syllabus</Text></TouchableOpacity>
                        <TouchableOpacity style={styles.syllabusItem}><Text style={styles.syllabusText}>Download Notes</Text></TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#0F172A" },
    scrollContent: { padding: 20, paddingBottom: 50 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25, marginTop: 10 },
    title: { fontSize: 24, fontWeight: "600", color: "#94A3B8" },
    titleName: { fontSize: 26, fontWeight: 'bold', color: '#E2E8F0' },
    profileIcon: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1E293B', borderWidth: 1, borderColor: '#334155' },

    sectionTitle: { fontSize: 20, fontWeight: '600', color: '#F1F5F9', marginBottom: 15, marginTop: 30 },

    upNextCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#818CF8', borderRadius: 16, padding: 20 },
    upNextTitle: { color: '#E0E7FF', fontSize: 14, fontWeight: 'bold' },
    upNextSubject: { color: 'white', fontSize: 22, fontWeight: 'bold', marginVertical: 4 },
    upNextLocation: { color: '#E0E7FF', fontSize: 14 },
    upNextTimeContainer: { alignItems: 'center', backgroundColor: 'white', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12 },
    upNextTime: { color: '#0F172A', fontSize: 16, fontWeight: 'bold', marginTop: 2 },

    horizontalScrollView: { marginHorizontal: -20, paddingHorizontal: 20 },
    gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 30 },
    gridItem: { backgroundColor: '#1E293B', borderRadius: 16, padding: 20, width: '48.5%', marginBottom: 15, borderWidth: 1, borderColor: '#334155' },
    gridItemLarge: { width: '100%' },
    gridTitle: { fontSize: 16, fontWeight: 'bold', color: '#F1F5F9', marginBottom: 15 },

    scheduleItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#334155' },
    scheduleTimeContainer: { width: '25%' },
    scheduleTimeContainerCurrent: { backgroundColor: '#818CF8', paddingVertical: 4, borderRadius: 8, alignItems: 'center' },
    scheduleTime: { color: '#94A3B8', fontSize: 13, fontWeight: 'bold' },
    scheduleDetails: { flex: 1, marginLeft: 15 },
    scheduleSubject: { color: '#E2E8F0', fontSize: 15, fontWeight: 'bold' },
    scheduleLocation: { color: '#94A3B8', fontSize: 13, marginTop: 2 },

    deadlineItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    deadlineTitle: { color: '#E2E8F0', fontSize: 14, fontWeight: '600' },
    deadlineDate: { color: '#94A3B8', fontSize: 12, marginTop: 3 },

    syllabusItem: { backgroundColor: '#334155', borderRadius: 10, padding: 12, alignItems: 'center', marginBottom: 10 },
    syllabusText: { color: '#E2E8F0', fontWeight: '600' },
});