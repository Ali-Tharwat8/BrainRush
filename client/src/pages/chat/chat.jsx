import { useParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useChat } from "@/hooks/chat/useChat";
import { Loader2, AlertCircle } from "lucide-react";

// Components
import ChatHeader from "@/components/chat/ChatHeader";
import MessageList from "@/components/chat/MessageList";
import ChatInput from "@/components/chat/ChatInput";

const PrivateChatPage = () => {
  const { username } = useParams();
  const { user } = useAuth();

  // Connect to our Hook
  const { messages, partner, isLoading, error, sendMessage } =
    useChat(username);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-background text-destructive">
        <AlertCircle className="w-12 h-12 mb-4" />
        <h2 className="text-xl font-bold">Connection Failed</h2>
        <p>{error}</p>
      </div>
    );
  }


  if (isLoading && !partner) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  const headerData = partner
    ? {
        username: partner.username,
        avatarUrl: partner.avatarUrl,
        isOnline: partner.status === "ONLINE",
      }
    : { username: username };

  return (
    <div className="flex flex-col h-[100dvh] bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10" />

      {/* --- HEADER --- */}
      <ChatHeader friend={headerData} />

      {/* --- MESSAGES --- */}
      <div className="flex-1 overflow-hidden relative flex flex-col">
        <MessageList
          messages={messages}
          currentUser={user}
          isLoading={isLoading && messages.length === 0}
        />
      </div>

      {/* --- INPUT --- */}
      <ChatInput onSend={sendMessage} />
    </div>
  );
};

export default PrivateChatPage;
