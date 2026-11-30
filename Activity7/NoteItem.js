
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

const NoteItem = ({ note, onEdit, onDelete }) => {
  return (
    <View style={styles.noteCard}>
      <View style={styles.noteContent}>
        <Text style={styles.noteTitle}>
          {note.title}
        </Text>

        <Text style={styles.noteDescription}>
          {note.description}
        </Text>

        <Text style={styles.noteDate}>
          {note.date}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit(note)}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(note.id)}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NoteItem;
