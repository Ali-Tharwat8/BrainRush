import { Navigate } from "react-router-dom"; 
import { Hero } from "@/components/landing/Hero";
import { useAuth } from "@/context/AuthContext";

const Index = () => {
  const { user, loading } = useAuth();

  // 1. Wait for auth check to finish
  if (loading) return null; 

  // 2. If User is Logged In -> Auto-Redirect to Dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-neon-cyan/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-neon-magenta/20 blur-[120px] pointer-events-none" />

      <Hero />
    </div>
  );
};

export default Index;