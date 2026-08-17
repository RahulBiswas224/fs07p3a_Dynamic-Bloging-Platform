// client/src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // Crucial for sending/receiving HTTP-only cookies
});

// Intercept responses to handle 401 Unauthorized globally
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // If you implement a /refresh endpoint later, you would catch the 401 here,
    // call the refresh endpoint, and retry the original request.
    if (error.response?.status === 401) {
      // Redirect to login or dispatch a logout action
      localStorage.removeItem('userInfo');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;