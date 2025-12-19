import { useState, useEffect, useMemo } from "react";
import {
  Loader2,
  Trophy,
  Volume2,
  VolumeX,
  Sparkles,
  Check,
  X,
  Crown,
  Medal,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

// Hooks
import { useQuizLogic } from "@/hooks/games/useQuizLogic";
import { usePartyMutations } from "@/hooks/games/usePartyMutations";

// Components
import { GameOver } from "@/components/game/GameOver";
import { CountdownOverlay } from "@/components/game/CountdownOverlay";
import { AnswerInput } from "@/components/game/Quiz/room/AnswerInput";
import { HostGradingDeck } from "@/components/game/Quiz/room/HostGradingDeck";
import { GameHeader } from "@/components/game/Quiz/room/GameHeader";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const QuizInterface = ({ roomCode }) => {
  const { user } = useAuth();
  const { joinPartyMutation } = usePartyMutations();

  // 1. Get Game State & Logic
  const {
    currentPhase,
    round,
    maxRounds,
    question,
    timeLeft,
    players,
    hasSubmitted,
    isHost,
    correctAnswer,
    submitAnswer,
    submitGrade,
    leaveGame,
    isMuted,
    toggleMute,
    nextRoomCode,
    leaderboard: finalLeaderboard,
  } = useQuizLogic(roomCode);

  const [inputVal, setInputVal] = useState("");

  // 2. Leaderboard Logic
  const liveLeaderboard = useMemo(
    () =>
      Object.entries(players || {})
        .map(([username, data]) => ({ username, ...data }))
        .sort((a, b) => b.score - a.score),
    [players]
  );

  // 3. ✅ CRITICAL FIX: Reset Input Logic
  // Clears text immediately when the phase becomes ANSWERING or Round changes
  useEffect(() => {
    if (currentPhase === "ANSWERING") {
      setInputVal("");
    }
  }, [round, currentPhase]);

  // 4. ✅ FIX: Simple State Setter
  // We trust AnswerInput to pass the raw string value
  const handleInputChange = (val) => {
    setInputVal(val);
  };

  // --- RENDER STATES ---

  // A. Loading
  if (!players || !question) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4 animate-pulse">
        <Loader2 className="w-12 h-12 text-neon-cyan animate-spin" />
        <p className="text-muted-foreground font-mono text-lg">
          INITIALIZING SYSTEM...
        </p>
      </div>
    );
  }

  // B. Game Over
  if (currentPhase === "FINISHED") {
    const results =
      finalLeaderboard && finalLeaderboard.length > 0
        ? finalLeaderboard
        : liveLeaderboard;

    return (
      <GameOver
        leaderboard={results}
        nextRoomCode={nextRoomCode}
        onPlayAgain={(code) => joinPartyMutation.mutate(code)}
      />
    );
  }

  // C. Countdown
  if (currentPhase === "COUNTDOWN" && round === 1) {
    return <CountdownOverlay targetTime={Date.now() + timeLeft * 1000} />;
  }

  // D. Main Game Layout
  return (
    <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-4 gap-6 px-4 animate-fade-in relative pt-6">
      {/* Sound Toggle */}
      <div className="absolute top-4 right-4 z-50 flex gap-2 lg:hidden">
        <Button variant="ghost" size="icon" onClick={toggleMute}>
          {isMuted ? (
            <VolumeX className="w-5 h-5" />
          ) : (
            <Volume2 className="w-5 h-5" />
          )}
        </Button>
      </div>

      {/* --- LEFT COL: LEADERBOARD --- */}
      <Card className="lg:col-span-1 h-fit bg-black/40 border-primary/20 backdrop-blur-md p-4 order-2 lg:order-1 shadow-xl">
        <div className="flex items-center justify-between font-bold text-neon-purple mb-2">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5" /> <span>STANDINGS</span>
          </div>
          <span className="text-xs bg-white/10 px-2 py-1 rounded text-muted-foreground font-mono">
            RND {round}/{maxRounds}
          </span>
        </div>
        <Separator className="bg-white/10" />

        <div className="p-2 space-y-2 max-h-[300px] lg:max-h-[600px] overflow-y-auto custom-scrollbar">
          {liveLeaderboard.map((p, i) => {
            const isMe = p.username === user?.username;
            const isCorrect = p.gradingStatus === "CORRECT";
            const isWrong = p.gradingStatus === "WRONG";

            let RankIcon = (
              <span className="text-xs font-mono text-muted-foreground">
                #{i + 1}
              </span>
            );
            if (p.score === liveLeaderboard[0]?.score)
              RankIcon = <Crown className="w-4 h-4 text-yellow-500" />;

            return (
              <div
                key={p.username}
                className={`flex justify-between items-center p-2 rounded-xl border transition-all ${
                  isMe
                    ? "bg-violet-500/20 border-violet-500/50"
                    : "bg-white/5 border-transparent"
                } ${
                  isCorrect
                    ? "border-green-500/50"
                    : isWrong
                    ? "border-red-500/50"
                    : ""
                }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-6 flex justify-center">{RankIcon}</div>
                  <div className="relative w-9 h-9 shrink-0">
                    <img
                      src={p.avatarUrl || "/default-avatar.png"}
                      className="w-full h-full rounded-full object-cover bg-black"
                      alt={p.username}
                    />
                    {p.framePhoto && (
                      <img
                        src={p.framePhoto}
                        className="absolute inset-0 w-full h-full scale-125"
                        alt="Frame"
                      />
                    )}
                    {isCorrect && (
                      <Check className="absolute -bottom-1 -right-1 w-3 h-3 text-green-500" />
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span
                      className="text-sm font-bold truncate max-w-[100px]"
                      style={{ color: p.fontColor, fontFamily: p.fontType }}
                    >
                      {p.displayName || p.username}
                    </span>
                  </div>
                </div>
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

      {/* --- CENTER COL: GAME STAGE --- */}
      <div className="lg:col-span-3 space-y-6 order-1 lg:order-2">
        <GameHeader
          round={round}
          maxRounds={maxRounds}
          timeLeft={timeLeft}
          onLeave={leaveGame}
        />

        {/* QUESTION */}
        <Card className="min-h-[200px] flex items-center justify-center p-8 bg-white/5 border border-white/10 rounded-2xl text-center shadow-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-50" />
          <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight drop-shadow-md font-display max-w-3xl">
            {question.text}
          </h2>
        </Card>

        {/* --- INTERACTION AREA --- */}
        <div className="min-h-[200px] animate-in fade-in slide-in-from-bottom-4 duration-500">
          {currentPhase === "TRANSITION" ? (
            <Card className="p-8 bg-neon-purple/10 border-neon-purple/50 flex flex-col items-center justify-center text-center gap-4">
              <Sparkles className="w-10 h-10 text-yellow-400 animate-pulse" />
              <div>
                <h3 className="text-sm text-muted-foreground uppercase tracking-widest mb-2">
                  The Answer Was
                </h3>
                <p className="text-3xl font-black text-white">
                  {correctAnswer}
                </p>
              </div>
              <p className="text-neon-cyan font-mono text-sm animate-pulse mt-4">
                NEXT ROUND STARTING...
              </p>
            </Card>
          ) : currentPhase === "ANSWERING" ? (
            <AnswerInput
              key={round} // 👈 Forces a fresh input component every round
              value={inputVal}
              onChange={handleInputChange}
              onSubmit={() => submitAnswer(inputVal)}
              disabled={hasSubmitted}
              hasSubmitted={hasSubmitted}
            />
          ) : currentPhase === "GRADING" ? (
            isHost ? (
              <HostGradingDeck
                players={players}
                onGrade={submitGrade}
                correctAnswer={correctAnswer}
              />
            ) : (
              <Card className="p-12 text-center border-yellow-500/30 bg-yellow-500/5 flex flex-col items-center gap-4">
                <Loader2 className="w-10 h-10 text-yellow-400 animate-spin" />
                <h3 className="text-xl font-bold text-yellow-400">
                  Grading in Progress
                </h3>
              </Card>
            )
          ) : null}
        </div>
      </div>
    </div>
  );
};
