import { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useSocket } from "@/context/SocketContext";
import { useAuth } from "@/context/AuthContext";
import { usePartyMutations } from "@/hooks/games/usePartyMutations";
import { toast } from "sonner";
import api from "@/lib/axios";

export const useLobbyLogic = (roomCode) => {
  const { socket } = useSocket();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  
  const {
    leavePartyMutation,
    kickPlayerMutation,
    promoteHostMutation
  } = usePartyMutations();

  // --- STATE ---
  const [players, setPlayers] = useState([]);
  const [partyName, setPartyName] = useState("");
  const [gameType, setGameType] = useState("");
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [messages, setMessages] = useState([]);

  
  const hasInitialized = useRef(false);

  // ============================================================
  // 1. ROBUST ENTRY LOGIC (DB First -> Then Socket)
  // ============================================================
  useEffect(() => {
    if (!user || !roomCode || !socket) return;
    
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    const performEntry = async () => {
      try {
        // A. CHECK DATABASE STATUS
        let currentPlayers = [];
        try {
           const checkRes = await api.get(`/party/${roomCode}`);
           currentPlayers = checkRes.data.data.players;
           setPartyName(checkRes.data.data.name);
           setGameType(checkRes.data.data.gameType);
        } catch (e) {
           throw new Error("Party not found");
        }

        const amIInList = currentPlayers.some(p => p.username === user.username);

        // B. AUTO-JOIN IF MISSING
        if (!amIInList) {
            try {
              await api.post("/party/join", { roomCode });
              // Refresh data after joining
              const afterJoin = await api.get(`/party/${roomCode}`);
              currentPlayers = afterJoin.data.data.players;
            } catch (joinErr) {
              if (!joinErr.response?.data?.message?.includes("already")) {
                 throw joinErr; 
              }
            }
        }

        // C. UPDATE LOCAL STATE
        setPlayers(currentPlayers);
        const me = currentPlayers.find(p => p.username === user.username);
        if (me) setIsReady(me.isReady);
        setIsLoading(false);

        // D. CONNECT SOCKET (Only AFTER DB is safe)
        socket.emit("join_party_session", roomCode);
        socket.emit("request_state_sync", roomCode);

      } catch (error) {
        console.error("Entry Failed:", error);
        toast.error(error.response?.data?.message || "Could not join lobby");
        navigate("/dashboard");
      }
    };

    performEntry();

    return () => {
        
    };
  }, [roomCode, user, socket, navigate]);


  // ============================================================
  // 2. REAL-TIME EVENT LISTENERS
  // ============================================================
  useEffect(() => {
    if (!socket) return;

    // Handler A: Sync Green Checks (RAM)
    const handleStateSync = (serverState) => {
       
        setPlayers(prev => prev.map(p => ({
            ...p,
            isReady: serverState[p.userId] || false
        })));
        
        // Update my own ready state
        if (user && serverState[user.id]) setIsReady(true);
    };

    // Handler B: Game Events
    const handlePartyUpdate = (raw) => {
      console.log("⚡ Update:", raw);
      
      const type = raw.type || raw.event;
      
      //  SMART NORMALIZER: Handles both flat keys and nested payloads
      const data = raw.payload ? { ...raw.payload, ...raw } : raw;

      switch (type) {
        // --- 1. JOIN ---
        case "PLAYER_JOINED":
          if (data.username !== user?.username) toast.info(`${data.username} joined!`);
          
          setPlayers(prev => {
            if (prev.some(p => p.username === data.username)) return prev;
            return [...prev, {
              ...data,
              isHost: false, 
              isReady: false 
           }];
          });
          break;

        // --- 2. LEAVE ---
        case "PLAYER_LEFT":
          if (data.username !== user?.username) toast.info(`${data.username} left.`);
          setPlayers(prev => prev.filter(p => p.username !== data.username));
          break;

        // --- 3. STATUS CHANGE (Ready Check) ---
        case "PLAYER_STATUS":
          // Uses userID now for safety
          setPlayers(prev => prev.map(p => 
            (p.userId === data.userId || p.username === data.username) 
                ? { ...p, isReady: data.isReady } 
                : p
          ));
          break;

        // --- 4. GAME START ---
        case "GAME_START":
          if (data.gameType && data.roomCode) {
              toast.success("Game Starting!");
              navigate(`/game/${data.gameType}/${data.roomCode}`);
          }
          break;

        // --- 5. KICK (Notification only) ---
        // Actual removal happens via force_leave_party event or local filtering
        case "PLAYER_KICKED":
          setPlayers(prev => prev.filter(p => p.username !== data.username));
          break;

        // --- 6. HOST PROMOTION ---
        case "HOST_PROMOTED":
           if (!data.username) break;
           toast.success(`${data.username} is now the Host!`);
           
           setPlayers(prev => prev.map(p => {
             const isNewHost = p.username === data.username;
             return { ...p, isHost: isNewHost };
           }));
           break;

        default: 
           break;
      }
    };

    // Handler C: Force Leave (Kicked)
    const handleForceLeave = (data) => {
        if (data.roomCode === roomCode) {
            toast.error("You have been kicked from the party.");
            navigate("/dashboard");
        }
    };

    // Handler D: Chat
    const handleChatMessage = (msg) => {
      setMessages((prev) => [...prev, { ...msg, type: 'user' }]);
    };
    
    const handleNotification = (note) => {
      setMessages((prev) => [...prev, { 
        id: Date.now(), 
        sender: "System", 
        content: note.message, 
        type: 'system', 
        timestamp: new Date() 
      }]);
    };

    socket.on("party_state_sync", handleStateSync);
    socket.on("party_update", handlePartyUpdate);
    socket.on("force_leave_party", handleForceLeave); // 👈 Added Listener
    socket.on("receive_party_message", handleChatMessage);
    socket.on("receive_notification", handleNotification);

    return () => {
      socket.off("party_update", handlePartyUpdate);
      socket.off("party_state_sync", handleStateSync);
      socket.off("force_leave_party", handleForceLeave);
      socket.off("receive_party_message", handleChatMessage);
      socket.off("receive_notification", handleNotification);
    };
  }, [socket, roomCode, user?.username, navigate, user?.id]);

  // ============================================================
  // 3. ACTIONS (API FIRST ARCHITECTURE)
  // ============================================================
  
  const sendChatMessage = (text) => {
    if (!text.trim()) return;
    socket.emit("send_party_message", { roomCode, message: text });
  };

  // ✅ SOCKET: Toggle Ready is purely visual/RAM, so it stays as Socket
  const toggleReady = () => {
    const newStatus = !isReady;
    setIsReady(newStatus);
    // Optimistic UI Update
    setPlayers(prev => prev.map(p => p.username === user.username ? { ...p, isReady: newStatus } : p));
    socket.emit("toggle_ready", { roomCode, isReady: newStatus });
  };

  // ✅ API: Leave Party
  const handleLeave = async () => {
    try {
      await leavePartyMutation.mutateAsync({ roomCode });
      // ❌ REMOVED: socket.emit("leave_party") 
      // The API now triggers the socket event
      toast.success("Left party");
      navigate("/dashboard");
    } catch (e) { console.error(e); }
  };

  // ✅ API: Start Game
  const startGame = async () => {
      try {
          await api.post("/party/start", { roomCode });
          // ❌ REMOVED: socket.emit("start_game")
      } catch (e) {
          toast.error(e.response?.data?.message || "Failed to start game");
      }
  };

  // ✅ API: Kick Player
  const handleKick = async (targetUsername) => {
      try {
        await kickPlayerMutation.mutateAsync({ roomCode, targetUsername });
        // ❌ REMOVED: socket.emit("kick_player")
        toast.success(`Kicked ${targetUsername}`);
      } catch (e) { console.error("Kick failed", e); }
  };

  // ✅ API: Promote Host
  const handlePromote = async (targetUsername) => {
      try {
        await promoteHostMutation.mutateAsync({ roomCode, targetUsername });
        // ❌ REMOVED: socket.emit("promote_host")
      } catch (e) { console.error("Promote failed", e); }
  };

  
   const handleReportUser = async (reportedUsername, reporterUsername, content) => {
    try {
        
        const response = await api.post("/report/create", { 
            reportedUsername: reportedUsername, // Matches req.body.reportedUsername
            content: content                    // Matches req.body.content
        });
        
        // 2. Notify the user
        toast.success(`Report submitted for ${reportedUsername}`);
        
    } catch (e) {
        console.error(e);
        toast.error("Failed to submit report");
    }
  };
 
  return {
    currentUser: user,
    players,
    isReady,
    partyName,
    toggleReady,
    startGame,
    handleLeave,
    isLoading,
    messages,
    sendChatMessage,
    handleKick,
    handlePromote,
    handleReportUser
  };
};