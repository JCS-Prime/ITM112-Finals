
import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import StudentsScreen from '../screens/StudentsScreen';
import StudentFormScreen from '../screens/StudentFormScreen';

export type RootStackParamList = {
  Dashboard: undefined;
  Students: undefined;
  StudentDetails: { studentId: number };
  StudentForm: { studentId?: number } | undefined;
};

type User = {
  id: number;
  name: string;
  email: string;
};

type AppNavigatorProps = {
  user: User;
  loading: boolean;
  error: string;
  onLogout: () => void;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator({
  user,
  loading,
  error,
  onLogout,
}: AppNavigatorProps) {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Dashboard"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#20364B',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: '#F4F5F7',
          },
        }}
      >
        <Stack.Screen
          name="Dashboard"
          options={{ title: 'Dashboard' }}
        >
          {({ navigation }) => (
            <View style={styles.container}>
              <Text style={styles.welcome}>
                Welcome back,
              </Text>

              <Text style={styles.name}>
                {user.name}
              </Text>

              <Text style={styles.email}>
                {user.email}
              </Text>

              <View style={styles.card}>
                <Text style={styles.cardTitle}>
                  Student Records
                </Text>

                <Text style={styles.description}>
                  Your account is authenticated and connected
                  to the Laravel API.
                </Text>
              </View>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => navigation.navigate('Students')}
              >
                <Text style={styles.buttonText}>
                  View Students
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.logoutButton}
                onPress={onLogout}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>
                    Sign out
                  </Text>
                )}
              </TouchableOpacity>

              {error !== '' && (
                <Text style={styles.error}>
                  {error}
                </Text>
              )}
            </View>
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Students"
          component={StudentsScreen}
          options={{ title: 'Student Records' }}
        />

        <Stack.Screen
          name="StudentForm"
          component={StudentFormScreen}
          options={({ route }) => ({
            title: route.params?.studentId
              ? 'Edit Student'
              : 'Add Student',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 28,
    justifyContent: 'center',
  },
  welcome: {
    color: '#737B84',
    fontSize: 16,
  },
  name: {
    color: '#20364B',
    fontSize: 30,
    fontWeight: '900',
    marginTop: 5,
  },
  email: {
    color: '#737B84',
    fontSize: 13,
    marginTop: 5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    marginTop: 35,
    borderLeftWidth: 4,
    borderLeftColor: '#C7A34B',
    borderRadius: 4,
  },
  cardTitle: {
    color: '#20364B',
    fontSize: 20,
    fontWeight: '800',
  },
  description: {
    color: '#737B84',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
  },
  primaryButton: {
    backgroundColor: '#20364B',
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    borderBottomWidth: 3,
    borderBottomColor: '#C7A34B',
  },
  logoutButton: {
    backgroundColor: '#64748B',
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  error: {
    color: '#B42318',
    textAlign: 'center',
    marginTop: 15,
  },
});
