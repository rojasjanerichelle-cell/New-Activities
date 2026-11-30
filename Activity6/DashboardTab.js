
import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

import { AppContext } from './AppContext';

export default function DashboardTab() {

  // Access shared data using useContext
  const { student, saving } = useContext(AppContext);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Student Dashboard
      </Text>

      <Text style={styles.subtitle}>
        Welcome to your dashboard!
      </Text>

      <View style={styles.card}>

        <Text style={styles.avatar}>🎓</Text>

        <Text style={styles.name}>
          {student.name}
        </Text>

        <Text style={styles.info}>
          Course: {student.course}
        </Text>

        <Text style={styles.info}>
          Year Level: {student.year}
        </Text>

        <Text style={styles.info}>
          Section: {student.section}
        </Text>

        {saving && (
          <Text style={styles.saving}>
            Saving...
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
    textAlign: 'center',
    color: '#667788',
    marginBottom: 25,
    marginTop: 8
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
    elevation: 4
  },

  avatar: {
    fontSize: 55,
    marginBottom: 15
  },

  name: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#245A91',
    marginBottom: 15
  },

  info: {
    fontSize: 16,
    color: '#444444',
    marginVertical: 6
  },

  saving: {
    color: '#E58A25',
    fontWeight: 'bold',
    marginTop: 15
  }

});
