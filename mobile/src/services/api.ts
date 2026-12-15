
const API_BASE_URL = 'http://127.0.0.1:8000/api';

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
) {
  const method = options.method || 'GET';

  console.log('API REQUEST:', method, endpoint);

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const responseText = await response.text();

  console.log('API STATUS:', response.status);
  console.log('API RESPONSE:', responseText);

  let data: any;

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error(`Invalid server response: ${responseText}`);
  }

  if (!response.ok) {
    console.log('API ERROR DETAILS:', data.errors || data);

    throw new Error(
      data.message || 'Something went wrong.'
    );
  }

  return data;
}
