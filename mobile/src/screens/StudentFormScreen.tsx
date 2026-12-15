import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

import {
  getStudents,
  deleteStudent,
  Student,
} from '../services/studentService';

type Props = NativeStackScreenProps<RootStackParamList, 'Students'>;

export default function StudentsScreen({ navigation }: Props) {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const loadStudents = useCallback(async () => {
    try {
      setError('');

      const response = await getStudents();
      setStudents(response.data);

      console.log('STUDENTS LOADED:', response.data);
    } catch (err) {
      console.log('LOAD STUDENTS FAILED:', err);

      setError(
        err instanceof Error ? err.message : 'Unable to load students.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadStudents();
    });

    return unsubscribe;
  }, [navigation, loadStudents]);

  const filteredStudents = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    if (!searchText) {
      return students;
    }

    return students.filter((student) =>
      `${student.name} ${student.email}`
        .toLowerCase()
        .includes(searchText)
    );
  }, [students, search]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadStudents();
  };

  const handleDelete = (student: Student) => {
    const confirmDelete = async () => {
      try {
        setDeletingId(student.id);

        console.log('SENDING DELETE REQUEST:', student.id);

        await deleteStudent(student.id);
        await loadStudents();

        if (typeof window !== 'undefined') {
          window.alert('Student deleted successfully.');
        } else {
          Alert.alert('Success', 'Student deleted successfully.');
        }
      } catch (err) {
        console.log('DELETE FAILED:', err);

        const message =
          err instanceof Error ? err.message : 'Unable to delete student.';

        if (typeof window !== 'undefined') {
          window.alert(message);
        } else {
          Alert.alert('Error', message);
        }
      } finally {
        setDeletingId(null);
      }
    };

    if (typeof window !== 'undefined') {
      const confirmed = window.confirm(
        `Are you sure you want to delete ${student.name}?`
      );

      if (confirmed) {
        confirmDelete();
      }

      return;
    }

    Alert.alert(
      'Delete Student',
      `Are you sure you want to delete ${student.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: confirmDelete,
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#D6A84B" />
        <Text style={styles.statusText}>Loading students...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
     
     <View style={styles.headerRow}>
        <Text style={styles.heading}>Student Records</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <Text style={styles.subtitle}>
        Manage students from your Laravel database.
      </Text>
      

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('StudentForm')}
      >
        <Text style={styles.buttonText}>+ Add Student</Text>
      </TouchableOpacity>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.retry} onPress={loadStudents}>
            Tap here to retry
          </Text>
        </View>
      ) : null}

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#D6A84B']}
          />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {search.trim()
              ? 'No matching students found.'
              : 'No student records found.'}
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.studentCard}>
            <Text style={styles.studentName}>{item.name}</Text>

            <Text style={styles.studentEmail}>{item.email}</Text>

            <Text style={styles.studentId}>
              Student ID: {item.id}
            </Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() =>
                  navigation.navigate('StudentForm', {
                    studentId: item.id,
                  })
                }
              >
                <Text style={styles.buttonText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(item)}
                disabled={deletingId === item.id}
              >
                {deletingId === item.id ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>Delete</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8FAFC',
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#101827',
  },
  subtitle: {
    color: '#64748B',
    marginTop: 5,
    marginBottom: 15,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 15,
    paddingVertical: 13,
    borderRadius: 8,
    fontSize: 15,
    marginBottom: 15,
    color: '#101827',
  },
  statusText: {
    marginTop: 12,
    color: '#64748B',
  },
  addButton: {
    backgroundColor: '#20364B',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 18,
  },
  studentCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  studentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#101827',
  },
  studentEmail: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 5,
  },
  studentId: {
    fontSize: 12,
    color: '#D6A84B',
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#2563EB',
    padding: 11,
    borderRadius: 6,
    alignItems: 'center',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#DC2626',
    padding: 11,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#64748B',
  },
  errorBox: {
    backgroundColor: '#FEE2E2',
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
  },
  errorText: {
    color: '#B91C1C',
  },
  retry: {
    color: '#1D4ED8',
    fontWeight: 'bold',
    marginTop: 8,
  },
  listContent: {
    paddingBottom: 20,
  },
});
