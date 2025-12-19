import { useState, useEffect, useCallback, useRef } from "react";
import { useSocket } from "@/context/SocketContext";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/axios";

export const useChat = (activeFriendUsername) => {
  const { socket } = useSocket();
  const { user } = useAuth();
  
  const [messages, setMessages] = useState([]);
  const [partner, setPartner] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const activeFriendRef = useRef(activeFriendUsername);

  useEffect(() => {
    activeFriendRef.current = activeFriendUsername;
  }, [activeFriendUsername]);

  // 1. FETCH HISTORY
  useEffect(() => {
    if (!activeFriendUsername) return;

    const fetchHistory = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get(`/chat/${activeFriendUsername}`);
        
        setMessages(data.data.messages || []);
        setPartner(data.data.partner || null);

      } catch (err) {
        console.error(err);
        setError("Could not load history");
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, [activeFriendUsername]);

  // 2. LISTEN FOR MESSAGES
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (newMessage) => {
      const currentFriend = activeFriendRef.current;
      const isFromFriend = newMessage.sender === currentFriend;
      const amISender = newMessage.sender === user?.username;
      
      if (isFromFriend || amISender) {
        setMessages((prev) => {
          if (prev.some(m => m.id === newMessage.id)) return prev;

          if (amISender) {
             const tempIndex = prev.findIndex(m => 
                 m.isTemp && m.content === newMessage.content
             );
             if (tempIndex !== -1) {
                 const updatedList = [...prev];
                 updatedList[tempIndex] = newMessage; 
                 return updatedList;
             }
          }
          return [...prev, newMessage];
        });
      }
    };

    socket.on("receive_private_message", handleNewMessage);
    return () => socket.off("receive_private_message", handleNewMessage);
  }, [socket, user]);

  // 3. SEND MESSAGE
  const sendMessage = useCallback((content) => {
    if (!socket || !content.trim() || !activeFriendUsername) return;

    const tempMessage = {
      id: Date.now().toString(),
      content: content,
      sender: user?.username,
      timestamp: new Date().toISOString(),
      isTemp: true 
    };

    setMessages((prev) => [...prev, tempMessage]);

    socket.emit("send_private_message", {
      receiverUsername: activeFriendUsername,
      content: content
    });

  }, [socket, activeFriendUsername, user]);

  return {
    messages,
    partner,
    isLoading,
    error,
    sendMessage
  };
};