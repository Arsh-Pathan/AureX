import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PieChart } from "react-native-gifted-charts";
import { Ionicons } from '@expo/vector-icons';

const TEACHER_INFO = { name: "Dr. Rajesh Kumar" };

const CLASS_DATA = [
  { className: 'Physics - A', students: 42, avgAttendance: 85, color: '#36A2EB' },
  { className: 'Physics - B', students: 38, avgAttendance: 78, color: '#FF6384' },
  { className: 'Mechanics', students: 45, avgAttendance: 88, color: '#4BC0C0' },
];

const SCHEDULE_DATA = [
    { time: '09:00', subject: 'Physics - Section A', room: 'Room 301', studentCount: 42 },
    { time: '10:30', subject: 'Physics Lab', room: 'Lab 02', studentCount: 42 },
    { time: '13:00', subject: 'Physics - Section B', room: 'Room 205', studentCount: 38 },
    { time: '14:30', subject: 'Mechanics Theory', room: 'Room 401', studentCount: 45 },
];

const PENDING_TASKS = [
    { id: '1', title: 'Grade Lab Reports - Physics A', dueDate: 'Today' },
    { id: '2', title: 'Prepare Lecture Notes - Chapter 5', dueDate: 'in 2 days' },
    { id: '3', title: 'Mark Attendance Records', dueDate: 'Today' },
];

export default function TeacherDashboard() {
  const nextClass = SCHEDULE_DATA[0];
  const totalStudents = CLASS_DATA.reduce((sum, c) => sum + c.students, 0);
  const avgClassAttendance = Math.round(CLASS_DATA.reduce((sum, c) => sum + c.avgAttendance, 0) / CLASS_DATA.length);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* --- HEADER --- */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Welcome back,</Text>
            <Text style={styles.titleName}>{TEACHER_INFO.name}!</Text>
          </View>
          <TouchableOpacity style={styles.profileIcon}>
            <Ionicons name="person-outline" size={28} color="#E2E8F0" />
          </TouchableOpacity>
        </View>

        {/* --- NEXT CLASS CARD --- */}
        <TouchableOpacity style={styles.upNextCard}>
          <View>
            <Text style={styles.upNextTitle}>Next Class</Text>
            <Text style={styles.upNextSubject}>{nextClass.subject}</Text>
            <Text style={styles.upNextLocation}>{nextClass.room} • {nextClass.studentCount} students</Text>
          </View>
          <View style={styles.upNextTimeContainer}>
            <Ionicons name="time-outline" size={24} color="#0F172A" />
            <Text style={styles.upNextTime}>{nextClass.time}</Text>
          </View>
        </TouchableOpacity>

        {/* --- CLASS OVERVIEW --- */}
        <Text style={styles.sectionTitle}>Your Classes</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScrollView}>
          {CLASS_DATA.map((item, index) => {
            const pieData = [
                { value: item.avgAttendance, color: item.color },
                { value: 100 - item.avgAttendance, color: '#334155' }
            ];
            return (
              <View style={styles.classCard} key={index}>
                <PieChart
                  data={pieData}
                  donut
                  radius={35}
                  innerRadius={25}
                  innerCircleColor={"#1E293B"}
                  centerLabelComponent={() => <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>{item.avgAttendance}%</Text>}
                />
                <Text style={styles.classNameText}>{item.className}</Text>
                <Text style={styles.classDetail}>{item.students} students</Text>
                <View style={[styles.statusBadge, { backgroundColor: `${item.color}30` }]}>
                  <Text style={[styles.statusText, { color: item.color }]}>Avg Attendance</Text>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* --- DASHBOARD GRID --- */}
        <View style={styles.gridContainer}>
          {/* --- Today's Schedule --- */}
          <View style={[styles.gridItem, styles.gridItemLarge]}>
            <Text style={styles.gridTitle}>Today's Classes</Text>
            {SCHEDULE_DATA.map((item, index) => (
                <View style={[styles.scheduleItem, index === SCHEDULE_DATA.length - 1 && { borderBottomWidth: 0 }]} key={item.subject}>
                    <View style={styles.scheduleTimeContainer}>
                        <Text style={styles.scheduleTime}>{item.time}</Text>
                    </View>
                    <View style={styles.scheduleDetails}>
                        <Text style={styles.scheduleSubject}>{item.subject}</Text>
                        <Text style={styles.scheduleLocation}>{item.room}</Text>
                    </View>
                    <View style={styles.studentCountBadge}>
                        <Ionicons name="people" size={16} color="#818CF8" />
                        <Text style={styles.studentCountText}>{item.studentCount}</Text>
                    </View>
                </View>
            ))}
          </View>

          {/* --- Pending Tasks --- */}
          <View style={styles.gridItem}>
            <Text style={styles.gridTitle}>Pending Tasks</Text>
            {PENDING_TASKS.map(item => (
                <View style={styles.taskItem} key={item.id}>
                    <View style={styles.taskCheckbox}>
                        <Ionicons name="ellipse-outline" size={18} color="#94A3B8" />
                    </View>
                    <View style={{flex: 1}}>
                        <Text style={styles.taskTitle} numberOfLines={1}>{item.title}</Text>
                        <Text style={styles.taskDate}>{item.dueDate}</Text>
                    </View>
                </View>
            ))}
          </View>

          {/* --- Class Statistics --- */}
          <View style={styles.gridItem}>
            <Text style={styles.gridTitle}>Statistics</Text>
            <View style={styles.statRow}>
                <Text style={styles.statLabel}>Total Students:</Text>
                <Text style={styles.statValue}>{totalStudents}</Text>
            </View>
            <View style={styles.statRow}>
                <Text style={styles.statLabel}>Avg Attendance:</Text>
                <Text style={styles.statValue}>{avgClassAttendance}%</Text>
            </View>
            <View style={styles.statRow}>
                <Text style={styles.statLabel}>Classes Today:</Text>
                <Text style={styles.statValue}>{SCHEDULE_DATA.length}</Text>
            </View>
          </View>

          {/* --- Quick Actions --- */}
          <View style={styles.gridItem}>
            <Text style={styles.gridTitle}>Quick Actions</Text>
            <TouchableOpacity style={styles.actionItem}><Text style={styles.actionText}>Mark Attendance</Text></TouchableOpacity>
            <TouchableOpacity style={styles.actionItem}><Text style={styles.actionText}>Create Assignment</Text></TouchableOpacity>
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
    classCard: { width: 160, backgroundColor: '#1E293B', borderRadius: 16, padding: 15, marginRight: 15, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
    classNameText: { color: '#F1F5F9', fontSize: 16, fontWeight: 'bold', marginTop: 15 },
    classDetail: { color: '#94A3B8', fontSize: 13, marginTop: 4, marginBottom: 12 },
    statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
    statusText: { fontSize: 12, fontWeight: 'bold' },

    gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 30 },
    gridItem: { backgroundColor: '#1E293B', borderRadius: 16, padding: 20, width: '48.5%', marginBottom: 15, borderWidth: 1, borderColor: '#334155' },
    gridItemLarge: { width: '100%' },
    gridTitle: { fontSize: 16, fontWeight: 'bold', color: '#F1F5F9', marginBottom: 15 },

    scheduleItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#334155' },
    scheduleTimeContainer: { width: '20%' },
    scheduleTime: { color: '#818CF8', fontSize: 13, fontWeight: 'bold' },
    scheduleDetails: { flex: 1, marginLeft: 15 },
    scheduleSubject: { color: '#E2E8F0', fontSize: 15, fontWeight: 'bold' },
    scheduleLocation: { color: '#94A3B8', fontSize: 13, marginTop: 2 },
    studentCountBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, gap: 4 },
    studentCountText: { color: '#818CF8', fontSize: 12, fontWeight: 'bold' },
    
    taskItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    taskCheckbox: { marginRight: 10 },
    taskTitle: { color: '#E2E8F0', fontSize: 14, fontWeight: '600' },
    taskDate: { color: '#94A3B8', fontSize: 12, marginTop: 3 },

    statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#334155' },
    statLabel: { color: '#94A3B8', fontSize: 14 },
    statValue: { color: '#818CF8', fontSize: 18, fontWeight: 'bold' },

    actionItem: { backgroundColor: '#334155', borderRadius: 10, padding: 12, alignItems: 'center', marginBottom: 10 },
    actionText: { color: '#E2E8F0', fontWeight: '600' },
});
