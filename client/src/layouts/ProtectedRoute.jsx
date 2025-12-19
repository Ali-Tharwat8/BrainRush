import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  // 1. Still checking? Show nothing (or a spinner)
  if (loading) return null; 

  // 2. No User? Kick them to Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. User exists? Let them in
  return children;
};

export default ProtectedRoute;