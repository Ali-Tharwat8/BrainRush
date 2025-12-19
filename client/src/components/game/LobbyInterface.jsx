import {
  Copy,
  Crown,
  Play,
  Users,
  LogOut,
  MoreVertical,
  Shield,
  UserX,
  CheckCircle2,
  Clock, // Imported explicitly or defined at bottom
} from "lucide-react";
import { useLobbyLogic } from "@/hooks/games/useLobbyLogic";
import { toast } from "sonner";
import { PartyChat } from "./PartyChat";

// Shadcn Components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InviteFriendDialog } from "@/components/game/InviteFriendDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const LobbyInterface = ({ roomCode }) => {
  const {
    players,
    isReady,
    toggleReady,
    startGame,
    currentUser,
    handleLeave,
    handleKick,
    handlePromote,
    partyName,
    isLoading,
    messages,
    sendChatMessage,
    handleReportUser,
  } = useLobbyLogic(roomCode);

  const copyCode = () => {
    navigator.clipboard.writeText(roomCode);
    toast.success("Room Code copied!");
  };

  const myPlayer = players.find((p) => p.username === currentUser?.username);
  const isMeHost = myPlayer?.isHost === true;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4 animate-pulse">
        <Users className="w-12 h-12 text-neon-cyan animate-pulse" />
        <div className="text-center text-neon-cyan font-mono text-lg">
          CONNECTING TO LOBBY...
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 animate-fade-in relative px-4">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-black/40 border border-white/5 p-4 rounded-xl backdrop-blur-md shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neon-cyan/10 rounded-lg border border-neon-cyan/20 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
            <Users className="w-5 h-5 text-neon-cyan" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground tracking-wide uppercase">
              {partyName || "LOBBY"}
            </h2>
          </div>
        </div>

        <div
          onClick={copyCode}
          className="group flex items-center gap-3 px-6 py-2 bg-background/50 border border-neon-purple/30 rounded-full cursor-pointer hover:bg-neon-purple/10 transition-all select-none"
        >
          <span className="text-sm text-muted-foreground uppercase tracking-widest">
            Code:
          </span>
          <span className="text-2xl font-mono font-black text-neon-purple drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]">
            {roomCode}
          </span>
          <Copy className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
        </div>

        <div className="flex items-center gap-3">
          <InviteFriendDialog roomCode={roomCode} />

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLeave}
            className="text-red-500 hover:text-red-400 hover:bg-red-500/10 gap-2 border border-red-500/20"
          >
            <LogOut className="w-4 h-4" />{" "}
            <span className="hidden sm:inline">Leave</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[550px]">
        {/* LEFT: PLAYER LIST */}
        <Card className="lg:col-span-2 border-primary/20 bg-black/40 backdrop-blur-md flex flex-col overflow-hidden shadow-xl">
          <CardHeader className="py-4 px-6 bg-white/5 border-b border-white/5 flex flex-row items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <span>Squad Members</span>
              <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs border border-primary/20 font-mono">
                {players.length} / 8
              </span>
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {players.map((p) => {
                const isThisMe = p.username === currentUser?.username;

                // 🎨 VISUAL CUSTOMIZATION LOGIC
                // ✅ Fix: Ensure we use the best available name
                const displayName = p.displayName || p.username;
                const avatar =
                  p.avatarUrl ||
                  "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";
               
                const fontType = p.fontType || "sans-serif";
                const fontColor =
                  p.fontColor || (isThisMe ? "#22d3ee" : "#FFFFFF"); // Default cyan for me, white for others

                return (
                  <div
                    key={p.username}
                    className={`
                      relative flex items-center justify-between p-3 rounded-xl border transition-all 
                      ${
                        isThisMe
                          ? "border-neon-cyan/50 bg-neon-cyan/5 shadow-[inset_0_0_10px_rgba(6,182,212,0.1)]"
                          : "border-white/10 bg-card/20 hover:bg-white/5"
                      }
                    `}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      {/* AVATAR + FRAME */}
                      <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                        {/* Avatar Image */}
                        <img
                          src={avatar}
                          alt={p.username}
                          className="w-10 h-10 rounded-full object-cover border border-white/10 z-10 bg-black"
                        />

                       
                      </div>

                      {/* NAME INFO */}
                      <div className="flex flex-col min-w-0">
                        <span
                          className="text-sm font-bold truncate"
                          style={{
                            fontFamily: fontType,
                            color: fontColor,
                            // Add slight glow for readability on dark backgrounds
                            textShadow: "0 0 10px rgba(0,0,0,0.5)",
                          }}
                        >
                          {displayName}
                        </span>

                        <div className="flex items-center gap-2">
                          {/* Always show @username for clarity */}
                          <span className="text-[10px] text-muted-foreground truncate">
                            @{p.username}
                          </span>
                          {p.isHost && (
                            <span className="text-[9px] text-yellow-500 flex items-center gap-1 font-bold bg-yellow-500/10 px-1.5 py-0.5 rounded border border-yellow-500/20">
                              <Crown className="w-3 h-3 fill-current" /> HOST
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Status Badge */}
                      <div
                        className={`
                        px-2 py-1 rounded text-[10px] font-bold border flex items-center gap-1.5
                        ${
                          p.isReady
                            ? "bg-green-500/10 text-green-500 border-green-500/30"
                            : "bg-yellow-500/10 text-yellow-500 border-yellow-500/30"
                        }
                      `}
                      >
                        {p.isReady ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          // Fallback clock icon if not imported
                          <ClockIcon className="w-3 h-3" />
                        )}
                        {p.isReady ? "READY" : "WAITING"}
                      </div>

                      {/* HOST CONTROLS */}
                      {isMeHost && !isThisMe && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-white/10 text-muted-foreground hover:text-white"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="bg-black/90 border-white/10 text-white backdrop-blur-xl"
                          >
                            <DropdownMenuLabel>
                              Manage {p.username}
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator className="bg-white/10" />
                            <DropdownMenuItem
                              onClick={() => handlePromote(p.username)}
                              className="gap-2 cursor-pointer hover:bg-white/10 focus:bg-white/10"
                            >
                              <Shield className="w-4 h-4 text-yellow-500" />{" "}
                              Promote to Host
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleKick(p.username)}
                              className="gap-2 cursor-pointer hover:bg-red-500/20 text-red-500 focus:text-red-500 focus:bg-red-500/20"
                            >
                              <UserX className="w-4 h-4" /> Kick Player
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>

          {/* ACTION BAR */}
          <div className="p-4 border-t border-white/10 bg-black/40 flex flex-col sm:flex-row justify-between items-center gap-4">
            <Button
              onClick={toggleReady}
              variant={isReady ? "outline" : "default"}
              className={`w-full sm:flex-1 font-bold h-12 text-lg uppercase tracking-wider transition-all ${
                isReady
                  ? "text-red-500 border-red-500/50 hover:bg-red-500/10 hover:text-red-400"
                  : "bg-neon-cyan text-black hover:bg-neon-cyan/80 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
              }`}
            >
              {isReady ? "Cancel Ready" : "I'm Ready!"}
            </Button>

            {isMeHost && (
              <Button
                onClick={startGame}
                disabled={players.some((p) => !p.isReady) || players.length < 2}
                className="w-full sm:flex-1 font-bold h-12 text-lg bg-neon-purple text-white hover:bg-neon-purple/80 shadow-[0_0_10px_rgba(168,85,247,0.3)] disabled:opacity-50 disabled:shadow-none transition-all"
              >
                <Play className="w-5 h-5 mr-2 fill-current" /> START GAME
              </Button>
            )}
          </div>
        </Card>

        {/* RIGHT: CHAT */}
        <div className="lg:col-span-1 h-full min-h-[400px]">
          <PartyChat
            messages={messages}
            onSendMessage={sendChatMessage}
            currentUser={currentUser}
            players={players}
            onReport={handleReportUser}
          />
        </div>
      </div>
    </div>
  );
};

// Fallback Icon Helper
const ClockIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
