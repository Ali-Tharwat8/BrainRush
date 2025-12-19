import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useSocket } from "@/context/SocketContext";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { usePartyMutations } from "@/hooks/games/usePartyMutations";

export const useGameLogic = (roomCode) => {
  const { socket } = useSocket();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // React Query Mutation for "Play Again"
  const { joinPartyMutation } = usePartyMutations();

  // ============================================================
  // 1. SOUND SYSTEM
  // ============================================================
  const [isMutedState, setIsMutedState] = useState(false);
  const isMutedRef = useRef(false);

  const audioRefs = useRef({
    click: new Audio("/sounds/click.mp3"),
    correct: new Audio("/sounds/correct.mp3"),
    wrong: new Audio("/sounds/wrong.mp3"),
    win: new Audio("/sounds/win.mp3"),
    lose: new Audio("/sounds/lose.mp3"),
    fanfare: new Audio("/sounds/fanfare.mp3"), // Phase change
  });

  const toggleMute = () => {
    setIsMutedState(prev => {
      const newVal = !prev;
      isMutedRef.current = newVal;
      return newVal;
    });
  };

  const playSound = (type) => {
    if (isMutedRef.current) return;
    const audio = audioRefs.current[type];
    if (audio) {
      audio.volume = 0.4;
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  };

  // ============================================================
  // 2. GAME STATE
  // ============================================================
  const [gameState, setGameState] = useState({
    status: "LOADING",        // LOADING, COUNTDOWN, PLAYING, TRANSITION, FINISHED
    round: 1,
    maxRounds: 3,
    roundEndTime: null,       // Server Timestamp
    timeLeft: 0,              // Local Countdown
    
    wordLength: 0,            
    revealWord: null,         // Only present during TRANSITION/FINISHED
    
    players: {},              
    leaderboard: null,        // Final Server Results
    nextRoomCode: null,       
  });

  // ============================================================
  // 3. SOCKET LISTENERS
  // ============================================================
  useEffect(() => {
    if (!socket || !user) return;

    console.log("🔌 Connecting to Hangman Session:", roomCode);

    const handleUpdate = (serverState) => {
      setGameState((prev) => {
        const rawStatus = serverState.currentPhase || serverState.status || "LOADING";
        const normalizedStatus = rawStatus.toUpperCase();

        // --- AUDIO TRIGGERS ---
        // 1. Game Start (Countdown)
        if (prev.status === "LOBBY" && normalizedStatus === "COUNTDOWN") {
            playSound("fanfare");
        }
        
        // 2. Game Over
        if (prev.status !== "FINISHED" && normalizedStatus === "FINISHED") {
            playSound("win");
            toast.success("Tournament Complete!");
        }

        // 3. Gameplay Sounds (Correct/Wrong Guess)
        if (serverState.players && prev.players && user?.username) {
            const myPrev = prev.players[user.username];
            const myNew = serverState.players[user.username];
            
            // Ensure we are actually playing and data changed
            if (myPrev && myNew && prev.status === 'PLAYING') {
                if (myNew.lives < myPrev.lives) playSound("wrong");
                else if (myNew.guessed.length > myPrev.guessed.length) playSound("correct");
            }
        }

        return {
          ...prev, 
          ...serverState, 
          status: normalizedStatus,

          //  SYNC TIMER: Calculate seconds remaining from server timestamp
          timeLeft: serverState.phaseEndTime 
            ? Math.max(0, Math.ceil((serverState.phaseEndTime - Date.now()) / 1000))
            : 0,
            
           //  Safety: Preserve players if payload is partial
           players: serverState.players || prev.players || {}, 
        };
      });
    };

    // Join Session
    socket.emit("join_game_session", roomCode);
    
    // Attach Listeners
    socket.on("game_state_update", handleUpdate);

    //  Retry logic
    const retryTimer = setTimeout(() => {
        if (gameState.status === 'LOADING') {
            socket.emit("join_game_session", roomCode);
        }
    }, 1500);

    return () => {
      socket.off("game_state_update", handleUpdate);
      clearTimeout(retryTimer);
    };
  }, [socket, roomCode, user?.username]); 

  // ============================================================
  // 4. LOCAL TIMER TICKER
  // ============================================================
  useEffect(() => {
    if (["FINISHED", "LOADING"].includes(gameState.status)) return;

    const timer = setInterval(() => {
      setGameState(prev => ({
        ...prev,
        timeLeft: Math.max(0, prev.timeLeft - 1)
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState.status]);

  // ============================================================
  // 5. ACTIONS
  // ============================================================
  
  const guessLetter = useCallback((letter) => {
    if (!socket || gameState.status !== "PLAYING") return;
    
    // Optimistic Check: Don't send request if already guessed
    const myData = gameState.players?.[user?.username];
    if (myData && myData.guessed.includes(letter)) return;

    playSound("click");
    socket.emit("guess_letter", { roomCode, letter });
  }, [socket, roomCode, gameState.status, gameState.players, user?.username]);

  const handleLeaveGame = () => {
    if (confirm("Are you sure you want to abort the mission?")) {
        socket.emit("leave_game", roomCode);
        navigate("/dashboard");
    }
  };

  //  Connects to Mutation
  const handlePlayAgain = (nextCode) => {
    if (!nextCode) return;
    joinPartyMutation.mutate(nextCode);
  };

  // ============================================================
  // 6. HELPER COMPUTATIONS
  // ============================================================

  const myData = (gameState.players && user?.username) ? (gameState.players[user.username] || {}) : {};
  
  //  LEADERBOARD LOGIC
  const localLeaderboard = Object.values(gameState.players).sort((a, b) => b.score - a.score);
  
  // Use Server leaderboard if finished (contains rewards), otherwise local
  const finalLeaderboard = (gameState.status === "FINISHED" && gameState.leaderboard?.length > 0)
    ? gameState.leaderboard
    : localLeaderboard;

  //  VISUAL HELPERS
  // If we are in TRANSITION (Breathing room) or FINISHED, show the full word
  const shouldRevealWord = ["TRANSITION", "FINISHED"].includes(gameState.status) || !!gameState.revealWord;

  return {
    // State
    currentPhase: gameState.status,
    round: gameState.round,
    maxRounds: gameState.maxRounds,
    wordLength: gameState.wordLength,
    timeLeft: gameState.timeLeft,
    leaderboard: finalLeaderboard,
    nextRoomCode: gameState.nextRoomCode,
    players: gameState.players,

    // Derived Data
    maskedWord: myData.maskedWord || Array(gameState.wordLength || 0).fill(null),
    revealWord: gameState.revealWord, // The actual word (sent during transition)
    shouldRevealWord, // Flag for UI
    
    // Player Specific
    lives: myData.lives ?? 6,
    guessed: myData.guessed || [],
    myStatus: myData.status || "playing", // won/lost/playing

    // Actions
    guessLetter,
    handleLeaveGame,
    handlePlayAgain,
    
    // Audio
    isMuted: isMutedState,
    toggleMute,
    
    // UI Helpers
    isLoading: gameState.status === "LOADING",
    statusMessage: 
        gameState.status === "TRANSITION" ? `WORD WAS: ${gameState.revealWord}` :
        gameState.status === "COUNTDOWN" ? "GET READY..." :
        "GUESS THE WORD"
  };
};