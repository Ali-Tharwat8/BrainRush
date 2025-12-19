import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

export const useAuthMutations = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth(); 

// --- 1. SIGNUP ---
  const signupMutation = useMutation({
    mutationFn: async (data) => {
      const payload = {
        username: data.username,
        email: data.email,
        password: data.password,
      };
      const response = await api.post("/auth/signup", payload);
      return response.data;
    },
    onSuccess: (data) => {
      setUser(data.data.user);
      toast.success("Account created! Level 1 Start.");
      navigate("/dashboard"); 
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Signup failed");
    },
  });

  // --- 2. LOGIN ---
  const loginMutation = useMutation({
    mutationFn: async (data) => {
      const response = await api.post("/auth/login", data);
      return response.data;
    },
    onSuccess: (data) => {
      setUser(data.data.user);
      toast.success("Welcome back, Hunter.");

      
      navigate("/dashboard");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Login failed");
    },
  });
  
  // --- 3. LOGOUT ---
  const logoutMutation = useMutation({
    mutationFn: async () => {
      await api.post("/auth/logout");
    },
    onSuccess: () => {
      setUser(null); 
      toast.success("Logged out successfully");
      navigate("/login");
    },
    onError: () => {
      // Even if API fails, we clear state locally to be safe
      setUser(null);
      navigate("/login");
    },
  });

  // --- 4. FORGOT PASSWORD ---
  const forgotPasswordMutation = useMutation({
    mutationFn: async (data) => {
      const response = await api.post("/auth/forgot-password", data);
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to send email");
    },
  });

  // --- 5. RESET PASSWORD ---
  const resetPasswordMutation = useMutation({
    mutationFn: async ({ token, data }) => {
      const response = await api.patch(`/auth/reset-password/${token}`, {
        password: data.password,
      });
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(data.message);
      navigate("/login");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Reset failed");
    },
  });

  return {
    signupMutation,
    loginMutation,
    logoutMutation, // Export this so Navbar can use it
    forgotPasswordMutation,
    resetPasswordMutation,
  };
};