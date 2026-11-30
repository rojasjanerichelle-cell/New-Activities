
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';

import NoteItem from './NoteItem';
import { getNotes, saveNotes } from './StorageService';
import styles from './styles';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // READ: Load saved notes when the app starts
  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const savedNotes = await getNotes();
      setNotes(savedNotes);
    } catch (error) {
      Alert.alert('Error', 'Unable to load notes.');
    } finally {
      setLoading(false);
    }
  };

  // Open modal for adding a new note
  const openAddModal = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setModalVisible(true);
  };

  // Open modal for editing an existing note
  const openEditModal = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setDescription(note.description);
    setModalVisible(true);
  };

  // CREATE and UPDATE
  const handleSave = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Missing Information', 'Please enter both title and description.');
      return;
    }

    let updatedNotes;

    if (editingId) {
      // UPDATE existing note
      updatedNotes = notes.map((note) =>
        note.id === editingId
          ? {
              ...note,
              title: title.trim(),
              description: description.trim(),
            }
          : note
      );
    } else {
      // CREATE new note
      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
        date: new Date().toLocaleString(),
      };

      updatedNotes = [newNote, ...notes];
    }

    try {
      await saveNotes(updatedNotes);
      setNotes(updatedNotes);
      setModalVisible(false);
      setTitle('');
      setDescription('');
      setEditingId(null);

      Alert.alert(
        'Success',
        editingId ? 'Note updated successfully!' : 'Note added successfully!'
      );
    } catch (error) {
      Alert.alert('Error', 'Unable to save your note.');
    }
  };

  // DELETE
  const handleDelete = (id) => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updatedNotes = notes.filter(
              (note) => note.id !== id
            );

            try {
              await saveNotes(updatedNotes);
              setNotes(updatedNotes);
            } catch (error) {
              Alert.alert('Error', 'Unable to delete note.');
            }
          },
        },
      ]
    );
  };

  // Show loading screen while retrieving saved notes
  if (loading) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F4F6FB',
      }}>
        <ActivityIndicator size="large" color="#6379D5" />
        <Text style={{ marginTop: 10, color: '#626B80' }}>
          Loading your notes...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Notes</Text>
        <Text style={styles.headerSubtitle}>
          Keep your thoughts organized.
        </Text>
      </View>

      {/* ADD NOTE BUTTON */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={openAddModal}
      >
        <Text style={styles.addButtonText}>
          + Add New Note
        </Text>
      </TouchableOpacity>

      {/* NOTES LIST */}
      <Text style={styles.sectionTitle}>
        Your Notes ({notes.length})
      </Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteItem
            note={item}
            onEdit={openEditModal}
            onDelete={handleDelete}
          />
        )}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              No Notes Yet
            </Text>
            <Text style={styles.emptyText}>
              Tap the Add New Note button to create your first note.
            </Text>
          </View>
        }
      />

      {/* ADD / EDIT MODAL */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>

            <Text style={styles.modalTitle}>
              {editingId ? 'Edit Note' : 'Create New Note'}
            </Text>

            <Text style={styles.inputLabel}>Note Title</Text>

            <TextInput
              style={styles.textInput}
              placeholder="Enter note title"
              placeholderTextColor="#A0A6B5"
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.inputLabel}>Description</Text>

            <TextInput
              style={[styles.textInput, styles.descriptionInput]}
              placeholder="Write your note here..."
              placeholderTextColor="#A0A6B5"
              value={description}
              onChangeText={setDescription}
              multiline
            />

            <View style={styles.modalButtons}>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}
              >
                <Text style={styles.modalButtonText}>
                  {editingId ? 'Update' : 'Save Note'}
                </Text>
              </TouchableOpacity>

            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}
