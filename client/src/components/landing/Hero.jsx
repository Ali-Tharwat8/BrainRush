import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import authContent from "@/data/auth-content.json";
import { Button } from "@/components/ui/button";
import { Gamepad2 } from "lucide-react"; // Import the Icon

export const Hero = () => {
  const { user } = useAuth();
  const content = authContent.landing;

  return (
    <div className="relative z-10 space-y-8 max-w-3xl animate-fade-in text-center flex flex-col items-center">
      
      {/* --- GLOWING ICON (New) --- */}
      <div className="relative group">
        {/* Glow Effect behind the icon */}
        <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full blur opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
        
        {/* The Icon Circle */}
        <div className="relative p-6 bg-background/50 border border-neon-cyan/30 rounded-full backdrop-blur-md ring-1 ring-neon-cyan/50 shadow-[0_0_40px_-10px_rgba(34,211,238,0.5)]">
          <Gamepad2 className="w-12 h-12 text-neon-cyan drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
        </div>
      </div>

      {/* --- TITLE --- */}
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
        <span className="bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta bg-clip-text text-transparent drop-shadow-sm">
          {content.title}
        </span>
      </h1>

      {/* --- SUBTITLE --- */}
      <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl">
        {content.subtitle}
      </p>

      {/* --- BUTTONS --- */}
      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8 w-full sm:w-auto">
        
        {user ? (
          <Link to="/dashboard">
            <Button 
              size="lg" 
              className="min-w-[200px] h-14 text-lg font-bold bg-neon-cyan text-black hover:bg-neon-cyan/90 shadow-[0_0_20px_-5px_rgba(34,211,238,0.6)] transition-all hover:scale-105"
            >
              Go to Dashboard
            </Button>
          </Link>
        ) : (
          <>
            {/* Sign In - PRIMARY (Cyan) */}
            <Link to="/login">
              <Button 
                size="lg" 
                className="min-w-[180px] h-12 text-lg font-bold bg-neon-cyan text-background hover:bg-neon-cyan/90 shadow-[0_0_20px_-5px_rgba(34,211,238,0.5)] transition-all hover:scale-105"
              >
                {content.loginButton}
              </Button>
            </Link>

            {/* Create Account - SECONDARY (Dark Glass) */}
            <Link to="/register">
              <Button 
                variant="outline"
                size="lg" 
                className="min-w-[180px] h-12 text-lg border-muted-foreground/20 bg-white/5 hover:bg-white/10 hover:border-neon-purple/50 hover:text-neon-purple transition-all"
              >
                {content.registerButton}
              </Button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};