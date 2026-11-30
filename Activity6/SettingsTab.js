
import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { AppContext } from './AppContext';

export default function SettingsTab() {

  // Access global state using useContext
  const { student, saving, updateStudent } =
    useContext(AppContext);

  // Local input states
  const [name, setName] = useState(student.name);
  const [course, setCourse] = useState(student.course);
  const [year, setYear] = useState(student.year);
  const [section, setSection] = useState(student.section);

  // Save updated student information
  const handleSave = () => {
    updateStudent({
      name,
      course,
      year,
      section
    });
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Student Settings
      </Text>

      <Text style={styles.subtitle}>
        Update your student information
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
        />

        <Text style={styles.label}>Course</Text>
        <TextInput
          style={styles.input}
          value={course}
          onChangeText={setCourse}
          placeholder="Enter your course"
        />

        <Text style={styles.label}>Year Level</Text>
        <TextInput
          style={styles.input}
          value={year}
          onChangeText={setYear}
          placeholder="Enter your year"
        />

        <Text style={styles.label}>Section</Text>
        <TextInput
          style={styles.input}
          value={section}
          onChangeText={setSection}
          placeholder="Enter your section"
        />

        <TouchableOpacity
          style={[
            styles.button,
            saving && styles.disabledButton
          ]}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.buttonText}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Text>
        </TouchableOpacity>

        {saving && (
          <Text style={styles.saving}>
            Please wait...
          </Text>
        )}

      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F0F6FF',
    justifyContent: 'center',
    padding: 20
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#245A91',
    textAlign: 'center'
  },

  subtitle: {
    color: '#667788',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 8
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    elevation: 4
  },

  label: {
    fontWeight: 'bold',
    color: '#245A91',
    marginBottom: 6,
    marginTop: 10
  },

  input: {
    borderWidth: 1,
    borderColor: '#C8D9EB',
    borderRadius: 9,
    padding: 12,
    backgroundColor: '#FAFCFF',
    fontSize: 15
  },

  button: {
    backgroundColor: '#347FC1',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25
  },

  disabledButton: {
    opacity: 0.6
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  },

  saving: {
    color: '#E58A25',
    textAlign: 'center',
    marginTop: 12
  }

});
