import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';

const ASSIGNMENTS_DATA = [
  { id: '1', title: 'Problem Set 1: Kinematics', className: 'Physics - A', dueDate: 'Today', submitted: 35, total: 42 },
  { id: '2', title: 'Lab Report: Simple Pendulum', className: 'Physics - B', dueDate: 'Tomorrow', submitted: 28, total: 38 },
  { id: '3', title: 'Numerical Problems - Chapter 3', className: 'Mechanics', dueDate: 'in 2 days', submitted: 40, total: 45 },
  { id: '4', title: 'Project: Energy Conservation', className: 'Physics - A', dueDate: 'in 5 days', submitted: 15, total: 42 },
];

export default function TeacherAssignmentsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* --- HEADER --- */}
        <View style={styles.header}>
          <Text style={styles.title}>Assignments</Text>
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add" size={28} color="#818CF8" />
          </TouchableOpacity>
        </View>

        {/* --- ASSIGNMENTS LIST --- */}
        <Text style={styles.sectionTitle}>Active Assignments</Text>
        {ASSIGNMENTS_DATA.map((assignment) => {
          const submissionRate = Math.round((assignment.submitted / assignment.total) * 100);
          return (
            <View key={assignment.id} style={styles.assignmentCard}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.assignmentTitle} numberOfLines={1}>{assignment.title}</Text>
                  <Text style={styles.className}>{assignment.className}</Text>
                </View>
                <Ionicons name="document-outline" size={28} color="#818CF8" />
              </View>

              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        width: `${submissionRate}%`,
                        backgroundColor: submissionRate >= 80 ? '#34D399' : submissionRate >= 50 ? '#FBBF24' : '#F472B6'
                      }
                    ]} 
                  />
                </View>
                <Text style={styles.progressText}>{assignment.submitted}/{assignment.total} submitted</Text>
              </View>

              <View style={styles.cardFooter}>
                <View style={styles.dueInfo}>
                  <Ionicons name="time-outline" size={16} color="#94A3B8" />
                  <Text style={styles.dueDate}>{assignment.dueDate}</Text>
                </View>
                <TouchableOpacity style={styles.viewButton}>
                  <Text style={styles.viewButtonText}>View</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F172A" },
  scrollContent: { padding: 20, paddingBottom: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25, marginTop: 10 },
  title: { fontSize: 28, fontWeight: "bold", color: "#E2E8F0" },
  addButton: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1E293B', borderWidth: 1, borderColor: '#334155' },
  
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#F1F5F9', marginBottom: 15 },
  
  assignmentCard: { backgroundColor: '#1E293B', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 },
  assignmentTitle: { fontSize: 16, fontWeight: 'bold', color: '#E2E8F0', marginBottom: 4 },
  className: { color: '#94A3B8', fontSize: 13 },
  
  progressContainer: { marginBottom: 15 },
  progressBar: { height: 8, backgroundColor: '#0F172A', borderRadius: 4, overflow: 'hidden', marginBottom: 8 },
  progressFill: { height: '100%', borderRadius: 4 },
  progressText: { color: '#94A3B8', fontSize: 12, textAlign: 'right' },
  
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#334155' },
  dueInfo: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dueDate: { color: '#94A3B8', fontSize: 12 },
  
  viewButton: { backgroundColor: '#818CF8', borderRadius: 8, paddingVertical: 8, paddingHorizontal: 16 },
  viewButtonText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
});
