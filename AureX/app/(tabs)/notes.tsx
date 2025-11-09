import { useRouter } from "expo-router";
import React, { JSX, useState, useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from '@expo/vector-icons';

const initialNotes = [
  {
    id: '1',
    title: 'Meeting Notes',
    content: 'Discussed Q3 roadmap and new feature integrations. Key takeaway: prioritize user feedback for the next sprint.',
    date: '2025-09-27',
  },
  {
    id: '2',
    title: 'Shopping List',
    content: 'Milk, Bread, Eggs, Coffee, and some vegetables for the week.',
    date: '2025-09-26',
  },
  {
    id: '3',
    title: 'App Ideas',
    content: 'A social media app for gardeners. A language learning app that uses AI to correct pronunciation.',
    date: '2025-09-25',
  },
  {
    id: '4',
    title: 'React Native Tips',
    content: 'Use FlatList for performance. Memoize components to prevent unnecessary re-renders. Use StyleSheet.create.',
    date: '2025-09-24',
  },
];


export default function NotesScreen(): JSX.Element {
  const router = useRouter();
  const [notes, setNotes] = useState(initialNotes);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');

  const filteredNotes = useMemo(() => {
    if (!searchQuery) return notes;
    return notes.filter(note =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [notes, searchQuery]);

  const handleSaveNote = () => {
    if (!newNoteTitle.trim() || !newNoteContent.trim()) {
      return; 
    }
    const newNote = {
      id: Date.now().toString(),
      title: newNoteTitle,
      content: newNoteContent,
      date: new Date().toISOString().split('T')[0],
    };
    setNotes([newNote, ...notes]);
    setModalVisible(false);
    setNewNoteTitle('');
    setNewNoteContent('');
  };

  const renderNoteItem = ({ item }: { item: typeof initialNotes[0] }) => (
    <TouchableOpacity style={styles.noteItem}>
      <Text style={styles.noteTitle}>{item.title}</Text>
      <Text style={styles.noteContent} numberOfLines={2}>{item.content}</Text>
      <Text style={styles.noteDate}>{item.date}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Notes</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#94A3B8" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search notes..."
          placeholderTextColor="#94A3B8"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredNotes}
        renderItem={renderNoteItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="reader-outline" size={60} color="#334155" />
            <Text style={styles.emptyText}>No notes found.</Text>
            <Text style={styles.emptySubtext}>Create your first note!</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.modalOverlay}
        >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>New Note</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Note Title"
                placeholderTextColor="#94A3B8"
                value={newNoteTitle}
                onChangeText={setNewNoteTitle}
              />
              <TextInput
                style={[styles.modalInput, styles.modalInputContent]}
                placeholder="Note Content"
                placeholderTextColor="#94A3B8"
                multiline
                value={newNoteContent}
                onChangeText={setNewNoteContent}
              />
              <View style={styles.modalActions}>
                <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={() => setModalVisible(false)}>
                  <Text style={styles.btnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btn} onPress={handleSaveNote}>
                  <Text style={styles.btnText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  header: {
    padding: 20,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  searchIcon: {
    paddingLeft: 15,
  },
  searchInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: '#E2E8F0',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  noteItem: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  noteContent: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 5,
    marginBottom: 10,
  },
  noteDate: {
    fontSize: 12,
    color: '#475569',
    textAlign: 'right',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#475569',
    marginTop: 15,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#334155',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#818CF8',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#818CF8',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalContent: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  modalInput: {
    backgroundColor: '#334155',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: '#E2E8F0',
    marginBottom: 15,
  },
  modalInputContent: {
    height: 120,
    textAlignVertical: 'top',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  btn: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#818CF8",
  },
  cancelBtn: {
    backgroundColor: '#334155',
    marginRight: 10,
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});