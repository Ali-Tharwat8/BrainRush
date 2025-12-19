import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client"; // The client library
import { useAuth } from "@/context/AuthContext";

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  // 1. WATCH THE USER
  // We need 'user' from AuthContext. 
  // If user is null (Guest), we DO NOT connect.
  // If user exists (Logged In), we connect immediately.
  const { user } = useAuth(); 
  
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  // 2. CONNECTION LIFECYCLE
  useEffect(() => {
    
    // --- SCENARIO A: LOGIN DETECTED ---
    // User just logged in, and we don't have a socket yet.
    if (user && !socket) {
      
      // Determine URL (Localhost vs Production)
      const socketUrl = import.meta.env.VITE_API_URL 
        ? import.meta.env.VITE_API_URL.replace("/api", "") // Remove /api because Socket lives at root
        : "http://localhost:5000";

      // ⚠️ CRITICAL CONFIGURATION ⚠️
      const socketInstance = io(socketUrl, {
        // This tells the browser: "Send the HttpOnly Cookie with this handshake!"
        // Without this, your Backend Middleware will reject the connection (Error: No token).
        withCredentials: true, 
        
        // If server restarts, try to reconnect automatically
        reconnection: true,    
      });

      // LISTEN FOR SUCCESS
      socketInstance.on("connect", () => {
        console.log("🟢 Socket Connected:", socketInstance.id);
        setIsConnected(true);
      });

      // LISTEN FOR ERRORS/DISCONNECTS
      socketInstance.on("disconnect", () => {
        console.log("🔴 Socket Disconnected");
        setIsConnected(false);
      });

      // Save instance to state so the whole app can use it
      setSocket(socketInstance);
    }

    // --- SCENARIO B: LOGOUT DETECTED ---
    // User clicked "Logout", but the socket is still open. Close it!
    if (!user && socket) {
      console.log("🛑 Logging out, closing socket...");
      socket.disconnect(); // Kill connection
      setSocket(null);     // Clear state
      setIsConnected(false);
    }

    // --- CLEANUP ---
    // If the user closes the browser tab, ensure we disconnect cleanly.
    return () => {
      if (socket) socket.disconnect();
    };
  }, [user, socket]); // Re-run this logic whenever 'user' changes (Login/Logout)

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};

// Hook Helper: Allows components to say `const { socket } = useSocket()`
export const useSocket = () => {
  return useContext(SocketContext);
};