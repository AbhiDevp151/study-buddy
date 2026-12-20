const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const API_BASE_URL = rawBaseUrl.endsWith('/api')
  ? rawBaseUrl
  : `${rawBaseUrl.replace(/\/$/, '')}/api`;

const getAuthHeaders = () => {
  const token = localStorage.getItem('study_buddy_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const request = async (endpoint, options = {}) => {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || data.message || `Request failed (${res.status})`);
  }
  return data;
};

export const authAPI = {
  login: async (email, password) => {
    const data = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) localStorage.setItem('study_buddy_token', data.token);
    return data;
  },
  register: async (email, password) => {
    const data = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) localStorage.setItem('study_buddy_token', data.token);
    return data;
  },
};

export const notesAPI = {
  getAll: () => request('/notes'),
  create: (noteData) =>
    request('/notes', { method: 'POST', body: JSON.stringify(noteData) }),
  update: (id, noteData) =>
    request(`/notes/${id}`, { method: 'PUT', body: JSON.stringify(noteData) }),
  delete: (id) => request(`/notes/${id}`, { method: 'DELETE' }),
};

export const tasksAPI = {
  getAll: () => request('/tasks'),
  create: (taskData) =>
    request('/tasks', { method: 'POST', body: JSON.stringify(taskData) }),
  toggle: (id) => request(`/tasks/${id}/toggle`, { method: 'PATCH' }),
  delete: (id) => request(`/tasks/${id}`, { method: 'DELETE' }),
};

export const focusAPI = {
  getAll: () => request('/focus'),
  create: (sessionData) =>
    request('/focus', { method: 'POST', body: JSON.stringify(sessionData) }),
};

export const tutorAPI = {
  chat: (message, file = null) =>
    request('/tutor/chat', {
      method: 'POST',
      body: JSON.stringify({ message, file }),
    }),
};