import axios from "axios";

// Utility function to get the token (can be enhanced if needed)
export const getToken = () => {
  return localStorage.getItem("authToken");
};

// Create axios instance
export const api = axios.create({
  baseURL: "/", // You can replace this with process.env.NEXT_PUBLIC_API_BASE_URL or similar
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to inject token
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
