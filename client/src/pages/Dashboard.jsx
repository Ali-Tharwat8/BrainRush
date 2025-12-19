import { useAuth } from "@/context/AuthContext";
import { useAuthMutations } from "@/hooks/auth/useAuthMutations";
import { LogOut, Trophy, Zap, Gamepad2, User } from "lucide-react";
import { Button } from "@/components/ui/button";

// 👇 IMPORT THE GAME DIALOGS
import { JoinGameDialog } from "@/components/game/JoinGameDialog";
import { CreateGameDialog } from "@/components/game/Hungman/CreateArcadeDialog";

const Dashboard = () => {
  const { user } = useAuth();
  const { logoutMutation } = useAuthMutations();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const stats = [
    {
      label: "Rank",
      value: "Diamond II",
      icon: Trophy,
      color: "text-yellow-500",
      border: "border-yellow-500/50",
    },
    {
      label: "XP Points",
      value: "12,450",
      icon: Zap,
      color: "text-neon-cyan",
      border: "border-neon-cyan/50",
    },
    {
      label: "Games Played",
      value: "84",
      icon: Gamepad2,
      color: "text-neon-purple",
      border: "border-neon-purple/50",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-neon-cyan/5 blur-[120px] rounded-full pointer-events-none" />

      {/* --- TOP NAVIGATION --- */}
      <nav className="border-b border-border/40 bg-background/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Gamepad2 className="w-6 h-6 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight">GamingSys</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full border border-border">
              <User className="w-4 h-4" />
              <span>{user?.email}</span>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-7xl mx-auto px-4 py-12 space-y-12 relative z-10">
        {/* Welcome Header */}
        <div className="text-center space-y-4 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold">
            Welcome back,{" "}
            <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
              {user?.username}
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your command center is ready. Check your stats or jump straight into
            the action.
          </p>

          {/*  ACTION BUTTONS AREA */}
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <div className="w-full sm:w-1/2">
              <CreateGameDialog />
            </div>
            <div className="w-full sm:w-1/2">
              <JoinGameDialog />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`bg-card/50 border ${stat.border} p-6 rounded-2xl backdrop-blur-sm hover:scale-[1.02] transition-transform duration-300 group`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-muted-foreground font-medium">
                  {stat.label}
                </span>
                <stat.icon
                  className={`w-6 h-6 ${stat.color} group-hover:animate-pulse`}
                />
              </div>
              <div className="text-3xl font-bold">{stat.value}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
