import axios from 'axios';

// Base API URL - Update this with your .NET backend URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5130/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
apiClient.interceptors.request.use(
  (config) => {
    console.log('API Request:', {
      url: config.url,
      method: config.method,
      data: config.data
    });
    
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for better error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.data);
    return response;
  },
  (error) => {
    console.error('API Error Details:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
    return Promise.reject(error);
  }
);

// Authentication API endpoints
export const authAPI = {
  // Login
  login: async (email, password, rememberMe) => {
    const response = await apiClient.post('/auth/login', {
      email,
      password,
      rememberMe,
    });
    return response.data;
  },

  // Register
  register: async (fullName, email, phone, password, confirmPassword) => {
    const response = await apiClient.post('/auth/register', {
      fullName,      // ✅ Matches C# FullName
      email,         // ✅ Matches C# Email
      phone,         // ✅ Matches C# Phone (not phoneNumber!)
      password,      // ✅ Matches C# Password
      confirmPassword, // ✅ Matches C# ConfirmPassword
    });
    return response.data;
  },

  // Logout
  logout: async () => {
    const response = await apiClient.post('/auth/logout');
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userFullName');
    }
    return response.data;
  },

  // Forgot Password
  forgotPassword: async (email) => {
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  },

  // Reset Password
  resetPassword: async (token, newPassword, confirmPassword) => {
    const response = await apiClient.post('/auth/reset-password', {
      token,
      newPassword,
      confirmPassword,
    });
    return response.data;
  },
};

export default apiClient;