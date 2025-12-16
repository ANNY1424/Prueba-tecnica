import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    return response.data;
  },
};

// Singers API
export const singersAPI = {
  getAll: async () => {
    const response = await api.get('/singers');
    return response.data;
  },
  
  getById: async (id) => {
    const response = await api.get(`/singers/${id}`);
    return response.data;
  },
  
  create: async (singer) => {
    const response = await api.post('/singers', singer);
    return response.data;
  },
  
  update: async (id, singer) => {
    const response = await api.put(`/singers/${id}`, singer);
    return response.data;
  },
  
  delete: async (id) => {
    const response = await api.delete(`/singers/${id}`);
    return response.data;
  },
  
  queryByNaturalLanguage: async (query) => {
    const response = await api.post('/singers/query', { query });
    return response.data;
  },
};

export default api;
