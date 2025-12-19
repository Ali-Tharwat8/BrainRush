import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // --- FIX: IGNORE AUTH ROUTES ---
    // If Login or Signup fails with 401, it means "Wrong Password" or "User Exists".
    // It does NOT mean "Token Expired". We should stop here.
    if (
        originalRequest.url.includes("/auth/login") || 
        originalRequest.url.includes("/auth/signup") ||
        originalRequest.url.includes("/auth/refresh-token") // Also stop if refresh itself fails
    ) {
      return Promise.reject(error);
    }

    // --- AUTO-REFRESH LOGIC ---
    // Only run this for PROTECTED routes (like /profile, /me, /dashboard)
    if (
      (error.response?.status === 401 || error.response?.status === 403) &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        await api.post("/auth/refresh-token");
        // Retry the original protected request with the new cookie
        return api(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;