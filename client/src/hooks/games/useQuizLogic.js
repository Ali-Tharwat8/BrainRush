import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useSocket } from "@/context/SocketContext";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { usePartyMutations } from "@/hooks/games/usePartyMutations";

export const useQuizLogic = (roomCode) => {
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
    fanfare: new Audio("/sounds/fanfare.mp3"), 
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
    status: "LOADING",       
    round: 1,
    maxRounds: 10,
    question: null,          
    players: {}, // ✅ This will now auto-contain framePhoto/fontColor from Backend
    leaderboard: null,       
    nextRoomCode: null,
    timeLeft: 0,            
    revealAnswer: false,    
  });

  // ============================================================
  // 3. SOCKET LISTENERS
  // ============================================================
  useEffect(() => {
    if (!socket || !roomCode) return;

    const handleStateUpdate = (serverState) => {
      setGameState((prev) => {
        const rawStatus = serverState.currentPhase || serverState.status || "LOADING";
        const normalizedStatus = rawStatus.toUpperCase();

        // --- AUDIO TRIGGERS ---
        if (prev.status !== "FINISHED" && normalizedStatus === "FINISHED") {
             playSound("win");
             toast.success("Quiz Complete!");
        }
        if (prev.status === "LOBBY" && normalizedStatus === "COUNTDOWN") {
             playSound("fanfare");
        }

        return {
          ...prev,
          ...serverState,
          status: normalizedStatus,
          
          // 🕒 SYNC TIMER
          timeLeft: serverState.phaseEndTime 
            ? Math.max(0, Math.ceil((serverState.phaseEndTime - Date.now()) / 1000))
            : 0,

          // 🛡️ DATA SYNC
          // Since backend 'emitGameUpdate' now sends the full player object with photos,
          // simply replacing it here works perfectly.
          players: serverState.players || prev.players || {}, 
        };
      });
    };

    // Join Session
    socket.emit("join_game_session", roomCode);

    // Attach Listeners
    socket.on("game_state_update", handleStateUpdate); 

    // 🛡️ Retry logic
    const retryTimer = setTimeout(() => {
        if (gameState.status === 'LOADING') {
            socket.emit("join_game_session", roomCode);
        }
    }, 1500);

    return () => {
      socket.off("game_state_update", handleStateUpdate);
      clearTimeout(retryTimer);
    };
  }, [socket, roomCode]);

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

  const submitAnswer = useCallback((answerText) => {
    if (!socket) return;
    playSound("click");
    socket.emit("submit_answer", { roomCode, answer: answerText });
  }, [socket, roomCode]);

  const submitGrade = useCallback((targetUsername, isCorrect) => {
    if (!socket) return;
    playSound(isCorrect ? "correct" : "wrong");
    socket.emit("submit_grade", { roomCode, playerUsername: targetUsername, isCorrect });
  }, [socket, roomCode]);

  const leaveGame = () => {
    if (confirm("Abort Mission? You will return to headquarters.")) {
        socket.emit("leave_game", roomCode);
        navigate("/dashboard");
    }
  };

  // ✅ Connects to the Mutation Logic safely
  const handlePlayAgain = (nextCode) => {
    if (!nextCode) return;
    if (joinPartyMutation && joinPartyMutation.mutate) {
        joinPartyMutation.mutate(nextCode);
    } else {
        console.error("Join Mutation not ready");
    }
  };

  // ============================================================
  // 6. HELPER COMPUTATIONS
  // ============================================================

  const myData = gameState.players[user?.username] || {};
  const isHost = myData.isHost || false;
  const hasSubmitted = myData.hasSubmitted || false;

  // 🧠 LEADERBOARD LOGIC
  const localLeaderboard = Object.values(gameState.players).sort((a, b) => b.score - a.score);
  
  const finalLeaderboard = (gameState.status === "FINISHED" && gameState.leaderboard?.length > 0)
    ? gameState.leaderboard
    : localLeaderboard;

  const shouldShowResult = gameState.revealAnswer || ["GRADING", "TRANSITION", "FINISHED"].includes(gameState.status);

  return {
    // State
    currentPhase: gameState.status, 
    round: gameState.round,
    maxRounds: gameState.maxRounds,
    question: gameState.question,
    players: gameState.players,
    leaderboard: finalLeaderboard,
    nextRoomCode: gameState.nextRoomCode,
    timeLeft: gameState.timeLeft,
    
    // User Specific
    isHost,
    hasSubmitted,
    
    // UI Helpers
    shouldShowResult,
    correctAnswer: gameState.question?.correctAnswer,
    
    // Actions
    submitAnswer,
    submitGrade,
    leaveGame,
    handlePlayAgain,
    
    // Audio 
    isMuted: isMutedState,
    toggleMute,
    
    // Dynamic Status Message for UI
    statusMessage: 
        gameState.status === "TRANSITION" ? "NEXT ROUND STARTING..." :
        gameState.status === "GRADING" ? (isHost ? "GRADE THE SQUAD" : "HOST IS GRADING...") :
        gameState.status === "COUNTDOWN" ? "GET READY..." :
        "WAITING..."
  };
};