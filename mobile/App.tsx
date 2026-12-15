
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { loginUser, logoutUser } from './src/services/authService';
import AppNavigator from './src/navigation/AppNavigator';

type User = {
  id: number;
  name: string;
  email: string;
};

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState<User | null>(null);

  // LOGIN
  const handleLogin = async () => {
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const result = await loginUser({
        email: email.trim(),
        password,
      });

      console.log('Authenticated user:', result.user);

      setUser(result.user);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the server.'
      );
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    try {
      setLoading(true);
      setError('');

      await logoutUser();

      setUser(null);
      setPassword('');
      setEmail('');
      setRememberMe(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to logout.'
      );
    } finally {
      setLoading(false);
    }
  };

  // AUTHENTICATED APP WITH NAVIGATION
  if (user) {
    return (
      <>
        <StatusBar style="light" />
        <AppNavigator
          user={user}
          loading={loading}
          error={error}
          onLogout={handleLogout}
        />
      </>
    );
  }

  // LOGIN SCREEN
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brandPanel}>
          <View style={styles.pattern}>
            {Array.from({ length: 18 }).map((_, index) => (
              <View
                key={index}
                style={[
                  styles.diagonalLine,
                  { left: index * 28 - 80 },
                ]}
              />
            ))}
          </View>

          <View style={styles.brandHeader}>
            <Text style={styles.brandName}>
              Student Records
            </Text>
          </View>

          <View style={styles.brandMessage}>
            <Text style={styles.brandTitle}>
              Records,{"\n"}kept in order.
            </Text>

            <Text style={styles.brandDescription}>
              Sign in to manage students, clubs, lockers and subjects.
            </Text>
          </View>

          <Text style={styles.brandFooter}>
            School Management System
          </Text>
        </View>

        <View style={styles.goldDivider} />

        <View style={styles.loginPanel}>
          <View style={styles.form}>
            <Text style={styles.heading}>Sign in</Text>

            <Text style={styles.subtitle}>
              Enter your account details to continue.
            </Text>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email</Text>

              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                placeholderTextColor="#A0A5AD"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Password</Text>

              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor="#A0A5AD"
                secureTextEntry
                editable={!loading}
              />
            </View>

            <TouchableOpacity
              style={styles.rememberContainer}
              activeOpacity={0.8}
              onPress={() => setRememberMe(!rememberMe)}
              disabled={loading}
            >
              <View
                style={[
                  styles.checkbox,
                  rememberMe && styles.checkboxChecked,
                ]}
              >
                {rememberMe && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </View>

              <Text style={styles.rememberText}>
                Keep me signed in
              </Text>
            </TouchableOpacity>

            {error !== '' && (
              <Text style={styles.errorText}>
                {error}
              </Text>
            )}

            <TouchableOpacity
              style={[
                styles.loginButton,
                loading && styles.loginButtonDisabled,
              ]}
              activeOpacity={0.85}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.loginButtonText}>
                  Sign in
                </Text>
              )}
            </TouchableOpacity>

            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>
                No account yet?{' '}
              </Text>

              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.registerLink}>
                  Create one
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.mobileFooter}>
            STUDENT RECORDS MANAGEMENT SYSTEM
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5F7',
  },

  scrollContent: {
    flexGrow: 1,
  },

  brandPanel: {
    minHeight: 285,
    backgroundColor: '#20364B',
    paddingHorizontal: 28,
    paddingTop: 48,
    paddingBottom: 28,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },

  pattern: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },

  diagonalLine: {
    position: 'absolute',
    top: -100,
    width: 1,
    height: 550,
    backgroundColor: 'rgba(255,255,255,0.055)',
    transform: [{ rotate: '42deg' }],
  },

  brandHeader: {
    zIndex: 1,
  },

  brandName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.2,
  },

  brandMessage: {
    zIndex: 1,
    marginTop: 38,
    marginBottom: 30,
  },

  brandTitle: {
    color: '#FFFFFF',
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '900',
    letterSpacing: -0.8,
  },

  brandDescription: {
    color: '#C1CED9',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 12,
    maxWidth: 290,
  },

  brandFooter: {
    color: '#9EAFBF',
    fontSize: 11,
    zIndex: 1,
    letterSpacing: 0.3,
  },

  goldDivider: {
    height: 4,
    backgroundColor: '#C7A34B',
  },

  loginPanel: {
    flexGrow: 1,
    backgroundColor: '#F4F5F7',
    paddingHorizontal: 28,
    paddingTop: 42,
    paddingBottom: 25,
    justifyContent: 'space-between',
  },

  form: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },

  heading: {
    color: '#20364B',
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -0.7,
  },

  subtitle: {
    color: '#737B84',
    fontSize: 13,
    marginTop: 5,
    marginBottom: 32,
  },

  fieldGroup: {
    marginBottom: 19,
  },

  label: {
    color: '#283746',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },

  input: {
    height: 50,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CFD2D6',
    borderRadius: 2,
    paddingHorizontal: 13,
    color: '#20364B',
    fontSize: 14,
  },

  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 1,
    marginBottom: 23,
  },

  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: '#8D959D',
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },

  checkboxChecked: {
    backgroundColor: '#20364B',
    borderColor: '#20364B',
  },

  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    lineHeight: 14,
  },

  rememberText: {
    color: '#727981',
    fontSize: 12,
  },

  errorText: {
    color: '#B42318',
    fontSize: 12,
    marginBottom: 12,
    lineHeight: 18,
  },

  loginButton: {
    height: 47,
    backgroundColor: '#20364B',
    borderRadius: 2,
    borderBottomWidth: 3,
    borderBottomColor: '#C7A34B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  loginButtonDisabled: {
    opacity: 0.65,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  registerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
  },

  registerText: {
    color: '#737B84',
    fontSize: 12,
  },

  registerLink: {
    color: '#20364B',
    fontSize: 12,
    fontWeight: '800',
    textDecorationLine: 'underline',
  },

  mobileFooter: {
    color: '#9AA1A9',
    fontSize: 9,
    textAlign: 'center',
    letterSpacing: 1,
    marginTop: 45,
    paddingBottom: 20,
  },
});
