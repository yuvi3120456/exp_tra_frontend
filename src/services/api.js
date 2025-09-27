import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

// Example endpoints - replace with real backend URLs later
export const AuthService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password) => api.post('/auth/register', { name, email, password }),
};

export const GroupService = {
  createGroup: (name, members) => api.post('/groups', { name, members }),
  getGroups: () => api.get('/groups'),
  getGroupById: (groupId) => api.get(`/groups/${groupId}`),
};

export const ExpenseService = {
  addExpense: (groupId, payload) => api.post(`/groups/${groupId}/expenses`, payload),
  getExpenses: (groupId) => api.get(`/groups/${groupId}/expenses`),
  settleUp: (groupId, payload) => api.post(`/groups/${groupId}/settle`, payload),
};


