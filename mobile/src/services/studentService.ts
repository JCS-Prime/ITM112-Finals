
import { apiRequest } from './api';
import { getStoredToken } from './authService';

export type Student = {
  id: number;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  created_at: string;
  updated_at: string;
};

type StudentsResponse = {
  message: string;
  data: Student[];
};

type StudentResponse = {
  message: string;
  data: Student;
};

async function getAuthHeaders() {
  const token = await getStoredToken();

  if (!token) {
    throw new Error('You are not logged in. Please sign in again.');
  }

  return {
    Authorization: `Bearer ${token}`,
  };
}

// GET all students
export async function getStudents(): Promise<StudentsResponse> {
  const headers = await getAuthHeaders();

  return apiRequest('/students', {
    method: 'GET',
    headers,
  });
}

// GET one student
export async function getStudent(id: number): Promise<StudentResponse> {
  const headers = await getAuthHeaders();

  return apiRequest(`/students/${id}`, {
    method: 'GET',
    headers,
  });
}

// CREATE student
export async function createStudent(
  student: {
    name: string;
    email: string;
    status: 'Active' | 'Inactive';
  }
): Promise<StudentResponse> {
const headers = await getAuthHeaders();

  return apiRequest('/students', {
    method: 'POST',
    headers,
    body: JSON.stringify(student),
  });
}

// UPDATE student
export async function updateStudent(
  id: number,
  student: {
    name: string;
    email: string;
    status: 'Active' | 'Inactive';
  }
): Promise<StudentResponse> {
  const headers = await getAuthHeaders();

  return apiRequest(`/students/${id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(student),
  });
}

// DELETE student
export async function deleteStudent(id: number): Promise<{ message: string }> {
  const headers = await getAuthHeaders();

  return apiRequest(`/students/${id}`, {
    method: 'DELETE',
    headers,
  });
}
