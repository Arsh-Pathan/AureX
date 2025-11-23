import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';

const NOTES_DATA = [
  { id: '1', title: 'Physics - Chapter 1: Mechanics', subject: 'Physics - A', lastUpdated: 'Today', pages: 24 },
  { id: '2', title: 'Physics - Chapter 2: Thermodynamics', subject: 'Physics - A', lastUpdated: '2 days ago', pages: 18 },
  { id: '3', title: 'Advanced Mechanics - Lecture 1', subject: 'Mechanics', lastUpdated: '1 week ago', pages: 32 },
  { id: '4', title: 'Physics Lab Guidelines', subject: 'Physics - B', lastUpdated: '3 days ago', pages: 12 },
];

export default function TeacherNotesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* --- HEADER --- */}
        <View style={styles.header}>
          <Text style={styles.title}>Class Notes</Text>
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add" size={28} color="#818CF8" />
          </TouchableOpacity>
        </View>

        {/* --- SEARCH BAR --- */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#94A3B8" />
          <Text style={styles.searchPlaceholder}>Search notes...</Text>
        </View>

        {/* --- NOTES LIST --- */}
        <Text style={styles.sectionTitle}>All Notes</Text>
        {NOTES_DATA.map((note) => (
          <TouchableOpacity key={note.id} style={styles.noteCard}>
            <View style={styles.noteHeader}>
              <View>
                <Text style={styles.noteTitle} numberOfLines={1}>{note.title}</Text>
                <Text style={styles.noteSubject}>{note.subject}</Text>
              </View>
              <Ionicons name="document-outline" size={28} color="#818CF8" />
            </View>
            
            <View style={styles.noteFooter}>
              <Text style={styles.noteInfo}>
                <Ionicons name="document-text-outline" size={12} color="#94A3B8" /> {note.pages} pages
              </Text>
              <Text style={styles.noteDate}>{note.lastUpdated}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F172A" },
  scrollContent: { padding: 20, paddingBottom: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, marginTop: 10 },
  title: { fontSize: 28, fontWeight: "bold", color: "#E2E8F0" },
  addButton: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1E293B', borderWidth: 1, borderColor: '#334155' },
  
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', borderRadius: 12, paddingHorizontal: 15, marginBottom: 25, borderWidth: 1, borderColor: '#334155' },
  searchPlaceholder: { color: '#94A3B8', fontSize: 16, marginLeft: 10, flex: 1, paddingVertical: 12 },
  
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#F1F5F9', marginBottom: 15 },
  
  noteCard: { backgroundColor: '#1E293B', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  noteHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  noteTitle: { fontSize: 16, fontWeight: 'bold', color: '#E2E8F0', marginBottom: 4 },
  noteSubject: { color: '#94A3B8', fontSize: 13 },
  
  noteFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTopWidth: 1, borderTopColor: '#334155' },
  noteInfo: { color: '#94A3B8', fontSize: 12 },
  noteDate: { color: '#818CF8', fontSize: 12, fontWeight: '600' },
});
