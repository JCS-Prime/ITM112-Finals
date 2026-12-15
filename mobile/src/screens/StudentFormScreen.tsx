import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

import {
  getStudent,
  createStudent,
  updateStudent,
} from '../services/studentService';

type Props = NativeStackScreenProps<RootStackParamList, 'StudentForm'>;

export default function StudentFormScreen({
  navigation,
  route,
}: Props) {
  const studentId = route.params?.studentId;
  const isEditing = studentId !== undefined;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active');
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (studentId === undefined) return;

    const id = studentId;

    async function loadStudent() {
      try {
        const response = await getStudent(id);
        setName(response.data.name);
        setEmail(response.data.email);
        setStatus(response.data.status);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to load student.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadStudent();
  }, [studentId]);

  async function handleSave() {
    if (!name.trim() || !email.trim()) {
      setError('Please enter both name and email.');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const student = {
        name: name.trim(),
        email: email.trim(),
        status,
      };

      if (isEditing && studentId !== undefined) {
        await updateStudent(studentId, student);
        Alert.alert('Success', 'Student updated successfully.');
      } else {
        await createStudent(student);
        Alert.alert('Success', 'Student created successfully.');
      }

      navigation.goBack();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to save student.'
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#20364B" />
        <Text>Loading student...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        {isEditing ? 'Edit Student' : 'Add Student'}
      </Text>

      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter student name"
        value={name}
        onChangeText={setName}
        editable={!saving}
      />

      <Text style={styles.label}>Email Address</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter email address"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        editable={!saving}
      />

      <Text style={styles.label}>Student Status</Text>

      <View style={styles.statusContainer}>
        <TouchableOpacity
          style={[
            styles.statusButton,
            status === 'Active' && styles.selectedStatus,
          ]}
          onPress={() => setStatus('Active')}
          disabled={saving}
        >
          <Text
            style={[
              styles.statusText,
              status === 'Active' && styles.selectedStatusText,
            ]}
          >
            Active
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.statusButton,
            status === 'Inactive' && styles.selectedStatus,
          ]}
          onPress={() => setStatus('Inactive')}
          disabled={saving}
        >
          <Text
            style={[
              styles.statusText,
              status === 'Inactive' && styles.selectedStatusText,
            ]}
          >
            Inactive
          </Text>
        </TouchableOpacity>
      </View>

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleSave}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            {isEditing ? 'Update Student' : 'Save Student'}
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 22,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#20364B',
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#20364B',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5D9DE',
    borderRadius: 8,
    padding: 14,
    fontSize: 15,
    marginBottom: 20,
  },
  statusContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statusButton: {
    flex: 1,
    padding: 14,
    borderWidth: 1,
    borderColor: '#D5D9DE',
    borderRadius: 8,
    alignItems: 'center',
  },
  selectedStatus: {
    backgroundColor: '#20364B',
    borderColor: '#20364B',
  },
  statusText: {
    color: '#20364B',
    fontWeight: '700',
  },
  selectedStatusText: {
    color: '#FFFFFF',
  },
  button: {
    backgroundColor: '#20364B',
    padding: 16,
    alignItems: 'center',
    borderRadius: 6,
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },
  error: {
    color: '#B42318',
    marginBottom: 15,
  },
});
