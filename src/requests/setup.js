import toast from "react-hot-toast";
import axios from "axios";

// Setup base URL here
const api = axios.create();

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Modify request config before sending
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    // Handle request error
    toast.error("Request error");
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Handle successful response
    return response;
  },
  (error) => {
    // Handle error response
    const { response } = error;
    if (response) {
      // Server responded with an error status code
      const { data, status } = response;
      // Handle specific error statuses
      if (status === 404) {
        toast.error("Resource not found");
      } else if (status === 401 || data.message === "Unauthenticated.") {
        if (!data?.data?.error === "Invalid Username/Password!") {
          toast.error("Unauthorized. Please log in again.");
          localStorage.removeItem("token");
        }
      } else {
        toast.error(data.message || "An error occurred");
      }
    } else {
      // No response received (possible network error)
      toast.error("No response received");
    }
    return Promise.reject(error);
  }
);

export default api;
