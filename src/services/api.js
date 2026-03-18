import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.duravital.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'An error occurred';
    return Promise.reject(new Error(message));
  }
);

export const contactService = {
  sendMessage: async (data) => {
    // Simulate API call for demo
    return new Promise((resolve) => {
      setTimeout(() => resolve({ success: true }), 1500);
    });
  },
};

export const productService = {
  getAll: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ products: [] }), 800);
    });
  },
  getById: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ product: null }), 800);
    });
  },
};

export default api;
