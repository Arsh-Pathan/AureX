import React, { JSX, useState, useMemo, useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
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
  Alert,
  Share,
  Linking,
} from "react-native";
import { Ionicons } from '@expo/vector-icons';

const initialNotes: Array<{id: string; title: string; content: string; date: string}> = [];
const initialDocs: Array<{id: string; name: string; uri: string; date: string}> = [];

const STORAGE_KEY = '@aurex_documents';
const NOTES_STORAGE_KEY = '@aurex_notes';

export default function NotesScreen(): JSX.Element {
  const [searchQuery, setSearchQuery] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [notes, setNotes] = useState<typeof initialNotes>(initialNotes);
  const [documents, setDocuments] = useState(initialDocs);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [storedDocs, storedNotes] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(NOTES_STORAGE_KEY),
        ]);
        if (storedDocs) {
          const parsed = JSON.parse(storedDocs);
          setDocuments(parsed);
          console.log('Loaded documents from storage:', parsed);
        }
        if (storedNotes) {
          const parsed = JSON.parse(storedNotes);
          setNotes(parsed);
          console.log('Loaded notes from storage:', parsed);
        }
      } catch (e) {
        console.error('Failed to load data:', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await Promise.all([
          AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(documents)),
          AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes)),
        ]);
        console.log('Saved documents and notes to storage');
      } catch (e) {
        console.error('Failed to save data:', e);
      }
    };
    if (!isLoading) {
      saveData();
    }
  }, [documents, notes, isLoading]);

  const filteredNotes = useMemo(() => {
    if (!notes || !searchQuery) return notes || [];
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
    setNotes([newNote, ...(notes || [])]);
    setModalVisible(false);
    setNewNoteTitle('');
    setNewNoteContent('');
  };

  const renderNoteItem = ({ item }: { item: typeof initialNotes[0] }) => (
    <TouchableOpacity 
      style={styles.noteItem}
      onLongPress={() => confirmDeleteNote(item.id)}
    >
      <View style={styles.noteAccent} />
      <View style={styles.noteBody}>
        <Text style={styles.noteTitle}>{item.title}</Text>
        <Text style={styles.noteContent} numberOfLines={3}>{item.content}</Text>
        <Text style={styles.noteDate}>{item.date}</Text>
      </View>
      <TouchableOpacity 
        style={styles.noteDeleteBtn}
        onPress={() => confirmDeleteNote(item.id)}
      >
        <Ionicons name="trash-outline" size={18} color="#EF4444" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderDocItem = ({ item }: { item: typeof initialDocs[0] }) => (
    <View style={styles.docItem}>
      <View style={styles.docInfo}>
        <Ionicons name="document-text-outline" size={22} color="#94A3B8" />
        <View style={{ marginLeft: 12, flex: 1 }}>
          <Text style={styles.docName} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.docDate}>{item.date}</Text>
        </View>
      </View>
      <View style={styles.docActions}>
        <TouchableOpacity style={styles.docBtn} onPress={() => handleViewDocument(item)}>
          <Text style={styles.docBtnText}>View</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.docBtn, { marginLeft: 8 }]} onPress={() => handleShareDocument(item)}>
          <Text style={styles.docBtnText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.docBtn, { marginLeft: 8, backgroundColor: '#334155' }]} onPress={() => confirmDeleteDocument(item.id)}>
          <Text style={styles.docBtnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const pickDocument = async () => {
    try {
      if (Platform.OS === 'web' && typeof document !== 'undefined') {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/pdf';
        input.style.display = 'none';
        document.body.appendChild(input);
        input.addEventListener('change', () => {
          const file = input.files && input.files[0];
          if (file) {
            const uri = URL.createObjectURL(file);
            const doc = {
              id: Date.now().toString(),
              name: file.name || 'document.pdf',
              uri,
              date: new Date().toISOString().split('T')[0],
            } as { id: string; name: string; uri: string; date: string };
            setDocuments(prev => [doc, ...prev]);
            Alert.alert('Document added', `${file.name} was added.`);
          } else {
            Alert.alert('Add Document', 'No file selected.');
          }
          setTimeout(() => {
            if (input.parentNode) input.parentNode.removeChild(input);
          }, 100);
        });
        input.click();
        return;
      }

      const DocumentPicker = await import('expo-document-picker');
      const res = await DocumentPicker.getDocumentAsync({ type: 'application/pdf' });
      const r: any = res;
      console.log('DocumentPicker result:', r);
      if (r && (r.type === 'cancel' || r.type === 'dismiss')) {
        return;
      }
      if (r && typeof r.uri === 'string' && r.uri.length > 0) {
        const name: string = (typeof r.name === 'string' && r.name.length > 0) ? r.name : 'document.pdf';
        const uri: string = r.uri;
        const doc: { id: string; name: string; uri: string; date: string } = {
          id: Date.now().toString(),
          name,
          uri,
          date: new Date().toISOString().split('T')[0],
        };
        setDocuments(prev => [doc, ...prev]);
        Alert.alert('Document added', `${name} was added.`);
        return;
      }

      Alert.alert('Add Document', 'No valid PDF was selected.');
    } catch (e: any) {
      console.error('pickDocument error', e);
      Alert.alert('Add Document', e?.message || 'Please install "expo-document-picker" to add documents, or add documents manually.');
    }
  };

  const handleViewDocument = async (doc: { uri: string }) => {
    try {
      if (Platform.OS === 'web') {
        window.open(doc.uri, '_blank');
      } else {
        await Linking.openURL(doc.uri);
      }
    } catch (e) {
      Alert.alert('Open Document', 'Unable to open this document.');
    }
  };

  const handleShareDocument = async (doc: { uri: string; name?: string }) => {
    try {
      console.log('shareDocument', doc);
      if (Platform.OS === 'web') {
        const shareData: any = { title: doc.name || 'Document', text: doc.name || 'Document', url: doc.uri };
        if ((navigator as any).share) {
          try {
            await (navigator as any).share(shareData);
            return;
          } catch (err) {
            console.warn('navigator.share failed', err);
          }
        }
        window.open(doc.uri, '_blank');
        return;
      }

      const sharePayload: any = {};
      if (doc.uri) sharePayload.url = doc.uri;
      if (doc.name) sharePayload.message = doc.name;
      await Share.share(sharePayload);
    } catch (e: any) {
      console.error('Share error', e);
      Alert.alert('Share Document', e?.message || 'Unable to share this document.');
    }
  };

  const confirmDeleteNote = (id: string) => {
    try {
      if (Platform.OS === 'web') {
        const ok = window.confirm('Are you sure you want to delete this note?');
        if (ok) setNotes(prevNotes => prevNotes.filter(n => n.id !== id));
        return;
      }
      Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => setNotes(prevNotes => prevNotes.filter(n => n.id !== id)) },
      ]);
    } catch (e) {
      console.error('confirmDeleteNote error', e);
      setNotes(prevNotes => prevNotes.filter(n => n.id !== id));
    }
  };

  const confirmDeleteDocument = (id: string) => {
    try {
      if (Platform.OS === 'web') {
        const ok = window.confirm('Are you sure you want to delete this document?');
        if (ok) setDocuments(docs => docs.filter(d => d.id !== id));
        return;
      }
      Alert.alert('Delete Document', 'Are you sure you want to delete this document?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => setDocuments(docs => docs.filter(d => d.id !== id)) },
      ]);
    } catch (e) {
      console.error('confirmDeleteDocument error', e);
      setDocuments(docs => docs.filter(d => d.id !== id));
    }
  };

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
        ListHeaderComponent={() => (
          <View>
            <View style={styles.docsHeader}>
              <Text style={styles.sectionTitle}>Documents</Text>
              <TouchableOpacity onPress={pickDocument} style={styles.addDocBtn}>
                <Text style={{ color: '#fff', fontWeight: '600' }}>+ Add PDF</Text>
              </TouchableOpacity>
            </View>
            {documents.length === 0 ? (
              <View style={styles.docsEmpty}>
                <Ionicons name="document-outline" size={36} color="#334155" />
                <Text style={styles.docsEmptyText}>No documents yet</Text>
              </View>
            ) : (
              <FlatList data={documents} renderItem={renderDocItem} keyExtractor={i => i.id} style={{ marginBottom: 12 }} />
            )}
            <View style={styles.notesHeader}>
              <Text style={styles.sectionTitle}>Notes</Text>
              <Text style={styles.sectionSub}>Personal memos & sketches</Text>
            </View>
          </View>
        )}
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
    flexDirection: 'row',
    backgroundColor: '#0B1220',
    borderRadius: 12,
    padding: 0,
    marginBottom: 15,
    overflow: 'hidden',
  },
  noteDeleteBtn: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noteAccent: {
    width: 6,
    backgroundColor: '#818CF8',
  },
  noteBody: {
    flex: 1,
    padding: 16,
  },
  noteTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  noteContent: {
    fontSize: 14,
    color: '#CBD5E1',
    marginTop: 8,
    marginBottom: 10,
  },
  noteDate: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'right',
  },
  docsHeader: {
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addDocBtn: {
    backgroundColor: '#818CF8',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  docsEmpty: {
    marginHorizontal: 20,
    paddingVertical: 18,
    alignItems: 'center',
  },
  docsEmptyText: {
    color: '#475569',
    marginTop: 8,
  },
  docItem: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  docInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  docName: {
    color: '#E2E8F0',
    fontWeight: '600',
  },
  docDate: {
    color: '#94A3B8',
    fontSize: 12,
  },
  docActions: {
    flexDirection: 'row',
    marginLeft: 12,
  },
  docBtn: {
    backgroundColor: '#818CF8',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  docBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  notesHeader: {
    marginHorizontal: 20,
    marginTop: 18,
    marginBottom: 8,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  sectionSub: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 4,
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