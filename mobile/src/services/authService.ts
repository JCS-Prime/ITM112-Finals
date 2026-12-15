
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { apiRequest } from './api';

type LoginCredentials = {
  email: string;
  password: string;
};

type LoginResponse = {
  message: string;
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
};

const TOKEN_KEY = 'student_records_token';

// Save token depending on platform
async function saveToken(token: string): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  }
}

// Read saved token
async function readToken(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return localStorage.getItem(TOKEN_KEY);
  }

  return SecureStore.getItemAsync(TOKEN_KEY);
}

// Delete saved token
async function removeToken(): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.removeItem(TOKEN_KEY);
  } else {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  }
}

export async function loginUser(
  credentials: LoginCredentials
): Promise<LoginResponse> {
  const data: LoginResponse = await apiRequest('/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

  if (!data.token) {
    throw new Error('Authentication token was not returned.');
  }

  await saveToken(data.token);

  return data;
}

export async function logoutUser(): Promise<void> {
  const token = await readToken();

  if (token) {
    await apiRequest('/logout', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  await removeToken();
}

export async function getStoredToken(): Promise<string | null> {
  return readToken();
}
