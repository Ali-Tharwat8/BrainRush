import { useEffect, useMemo } from "react";
import {
  Heart,
  Trophy,
  Timer,
  Loader2,
  LogOut,
  Volume2,
  VolumeX,
  Sparkles,
  Skull,
  Medal,
  Crown,
} from "lucide-react";

// Hook
import { useGameLogic } from "@/hooks/games/useHangmanLogic";
import { useAuth } from "@/context/AuthContext";

// Components
import { CountdownOverlay } from "@/components/game/CountdownOverlay";
import { GameOver } from "@/components/game/GameOver";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// Keyboard Layout
const KEYS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const GameInterface = ({ roomCode }) => {
  const { user } = useAuth();

  // 1. CONNECT TO LOGIC HOOK
  const {
    currentPhase,
    round,
    maxRounds,
    timeLeft,

    // Game Data
    players,
    maskedWord,
    revealWord,

    // Player Specific
    lives,
    guessed,
    guessLetter,
    handleLeaveGame,
    handlePlayAgain,

    // Meta
    isMuted,
    toggleMute,
    nextRoomCode,
    leaderboard: finalLeaderboard,
  } = useGameLogic(roomCode);

  // 2. INPUT HANDLER (Keyboard)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (currentPhase !== "PLAYING") return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")
        return;

      const char = e.key.toUpperCase();
      if (/^[A-Z]$/.test(char)) {
        guessLetter(char);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [guessLetter, currentPhase]);

  // 3. LIVE LEADERBOARD
  const liveLeaderboard = useMemo(
    () =>
      Object.entries(players || {})
        .map(([username, data]) => ({ username, ...data }))
        .sort((a, b) => b.score - a.score),
    [players]
  );

  // --- RENDER STATES ---

  // A. Loading
  if (!players || currentPhase === "LOADING") {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4 animate-pulse">
        <Loader2 className="w-12 h-12 text-neon-cyan animate-spin" />
        <p className="text-muted-foreground font-mono text-lg">
          INITIALIZING BATTLEFIELD...
        </p>
      </div>
    );
  }

  // B. Game Over
  if (currentPhase === "FINISHED") {
    // Prefer finalLeaderboard from backend, fallback to live
    const results =
      finalLeaderboard && finalLeaderboard.length > 0
        ? finalLeaderboard
        : liveLeaderboard;

    return (
      <GameOver
        leaderboard={results}
        nextRoomCode={nextRoomCode}
        onPlayAgain={handlePlayAgain}
        onExit={handleLeaveGame}
      />
    );
  }

  // C. Countdown
  if (currentPhase === "COUNTDOWN") {
    return <CountdownOverlay targetTime={Date.now() + timeLeft * 1000} />;
  }

  // D. Main Game Layout
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 w-full max-w-7xl animate-fade-in relative px-4 pt-8">
      {/* Sound Toggle (Mobile) */}
      <div className="absolute top-4 right-4 flex gap-2 lg:hidden z-50">
        <Button variant="ghost" size="icon" onClick={toggleMute}>
          {isMuted ? (
            <VolumeX className="w-5 h-5" />
          ) : (
            <Volume2 className="w-5 h-5" />
          )}
        </Button>
      </div>

      {/* --- LEFT: LEADERBOARD (UPDATED VISUALS) --- */}
      <Card className="lg:col-span-1 border-primary/20 bg-black/40 backdrop-blur-md h-fit order-2 lg:order-1 shadow-xl">
        <div className="p-4 flex items-center justify-between font-bold text-neon-purple">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            <span>RANKING</span>
          </div>
          <span className="text-xs bg-white/10 px-2 py-1 rounded text-muted-foreground font-mono">
            RND {round}/{maxRounds}
          </span>
        </div>
        <Separator className="bg-white/10" />

        {/* PLAYER LIST */}
        <div className="p-2 space-y-2 max-h-[300px] lg:max-h-[600px] overflow-y-auto custom-scrollbar">
          {liveLeaderboard.map((p, i) => {
            const isMe = p.username === user?.username;
            const isDead = p.lives <= 0;
            const isWinner = p.status === "won";

            // Determine Rank Icon
            let RankIcon = (
              <span className="font-mono font-bold text-muted-foreground/50 text-xs">
                #{i + 1}
              </span>
            );
            if (p.score === liveLeaderboard[0]?.score)
              RankIcon = (
                <Crown className="w-4 h-4 text-yellow-500 fill-yellow-500/20" />
              );
            else if (liveLeaderboard[1] && p.score === liveLeaderboard[1].score)
              RankIcon = <Medal className="w-4 h-4 text-gray-300" />;
            else if (liveLeaderboard[2] && p.score === liveLeaderboard[2].score)
              RankIcon = <Medal className="w-4 h-4 text-amber-600" />;

            return (
              <div
                key={p.username}
                className={`flex justify-between items-center p-2 rounded-xl border transition-all ${
                  isMe
                    ? "bg-violet-500/20 border-violet-500/50"
                    : "bg-white/5 border-transparent hover:bg-white/10"
                } ${isDead ? "opacity-60 grayscale" : ""}`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  {/* Rank */}
                  <div className="w-6 flex justify-center shrink-0">
                    {RankIcon}
                  </div>

                  {/* Avatar + Frame */}
                  <div className="relative w-9 h-9 shrink-0">
                    <img
                      src={
                        p.avatarUrl ||
                        "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg"
                      }
                      className="w-full h-full rounded-full object-cover bg-black"
                      alt={p.username}
                    />
                    {p.framePhoto && (
                      <img
                        src={p.framePhoto}
                        className="absolute inset-0 w-full h-full object-contain scale-125 pointer-events-none"
                        alt="Frame"
                      />
                    )}
                  </div>

                  {/* Name & Status */}
                  <div className="flex flex-col min-w-0">
                    <span
                      className="text-sm font-bold truncate max-w-[100px]"
                      style={{
                        color: p.fontColor || (isMe ? "#22d3ee" : "#ffffff"), // Fallback to cyan if me, else white
                        fontFamily: p.fontType || "inherit",
                      }}
                    >
                      {p.displayName || p.username}
                    </span>

                    {/* Subtext: @username + Badges */}
                    <div className="flex items-center gap-2">
                      {/* Only show username if it differs from display name or for clarity */}
                      <span className="text-[9px] text-muted-foreground truncate">
                        @{p.username}
                      </span>

                      {isDead && (
                        <span className="text-[9px] text-red-500 font-bold flex items-center gap-0.5">
                          <Skull className="w-3 h-3" />
                        </span>
                      )}
                      {isWinner && (
                        <span className="text-[9px] text-green-500 font-bold flex items-center gap-0.5">
                          <Trophy className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Score */}
                <span
                  className={`font-mono font-bold ${
                    isMe ? "text-neon-cyan" : "text-white"
                  }`}
                >
                  {p.score}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* --- CENTER: GAME BOARD --- */}
      <div className="lg:col-span-3 space-y-8 order-1 lg:order-2">
        {/* HUD */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full border font-mono font-bold text-lg ${
                timeLeft <= 10
                  ? "border-red-500 text-red-500 animate-pulse"
                  : "border-neon-cyan/50 text-neon-cyan"
              }`}
            >
              <Timer className="w-5 h-5" />
              {timeLeft}s
            </div>

            {/* Desktop Controls */}
            <div className="hidden lg:flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMute}
                className="text-white/50 hover:text-white"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLeaveGame}
                className="text-red-500/50 hover:text-red-500"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="w-full sm:w-1/2 space-y-1">
            <div className="flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
              <span>System Integrity</span>
              <span>{lives} / 6</span>
            </div>
            <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/10">
              <div
                className={`h-full transition-all duration-500 ease-out ${
                  lives <= 2
                    ? "bg-red-500 shadow-[0_0_10px_red]"
                    : "bg-neon-cyan shadow-[0_0_10px_cyan]"
                }`}
                style={{ width: `${(lives / 6) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* --- MAIN STAGE --- */}
        <div className="min-h-[250px] relative">
          {/* A. TRANSITION OVERLAY (Show Answer) */}
          {currentPhase === "TRANSITION" && (
            <div className="absolute inset-0 z-20 flex items-center justify-center animate-in fade-in zoom-in-95 duration-300">
              <Card className="w-full h-full bg-black/80 backdrop-blur-xl border-neon-purple/50 flex flex-col items-center justify-center gap-6 p-8 shadow-[0_0_50px_rgba(168,85,247,0.2)]">
                <Sparkles className="w-12 h-12 text-yellow-400 animate-spin-slow" />
                <div className="text-center">
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-[0.3em] mb-2">
                    The word was
                  </p>
                  <h2 className="text-4xl md:text-6xl font-black text-white tracking-widest drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                    {revealWord}
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-neon-cyan font-mono animate-pulse mt-4">
                  <Timer className="w-4 h-4" />
                  <span>NEXT ROUND STARTING...</span>
                </div>
              </Card>
            </div>
          )}

          {/* B. GAMEPLAY WORD (Masked) */}
          <Card className="h-full min-h-[250px] flex flex-col items-center justify-center border-white/10 bg-white/5 relative overflow-hidden py-8">
            {/* Background Grid/Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <div className="flex justify-center gap-2 sm:gap-4 flex-wrap px-4 relative z-10">
              {maskedWord.map((char, i) => (
                <div
                  key={i}
                  className={`w-10 h-14 sm:w-16 sm:h-20 flex items-center justify-center text-3xl sm:text-5xl font-black rounded-lg border-b-4 transition-all duration-300 ${
                    char
                      ? "border-neon-cyan bg-neon-cyan/10 text-neon-cyan shadow-[0_0_20px_rgba(34,211,238,0.3)] -translate-y-2"
                      : "border-white/20 bg-white/5 text-transparent"
                  }`}
                >
                  {char || "_"}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* --- KEYBOARD --- */}
        <div className="grid grid-cols-7 sm:grid-cols-9 gap-2 pb-8">
          {KEYS.map((key) => {
            const isUsed = guessed.includes(key);
            return (
              <Button
                key={key}
                onClick={() => guessLetter(key)}
                disabled={isUsed || currentPhase !== "PLAYING" || lives <= 0}
                variant="outline"
                className={`h-12 text-lg font-bold transition-all ${
                  isUsed
                    ? "opacity-30 border-transparent bg-white/5 text-muted-foreground"
                    : "hover:border-neon-purple hover:text-neon-purple hover:bg-neon-purple/10 active:scale-95 bg-black/40 border-white/10"
                }`}
              >
                {key}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
