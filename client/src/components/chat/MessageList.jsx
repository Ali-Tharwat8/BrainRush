import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const MessageList = ({ messages, currentUser, isLoading }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
        <p>No messages yet.</p>
        <p className="text-sm">Start the conversation!</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto px-4 py-6 custom-scrollbar">
      <div className="container mx-auto max-w-4xl space-y-4">
        {messages.map((msg, index) => {
          const isMe = msg.sender === currentUser?.username;
          const isTemp = msg.isTemp;

          return (
            <div
              key={msg.id || index}
              className={cn(
                "flex animate-in slide-in-from-bottom-2 duration-300",
                isMe ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[80%] sm:max-w-[60%] px-4 py-3 rounded-2xl break-words shadow-sm relative group",
                  isMe
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "glass-card rounded-bl-none border border-white/10",
                  isTemp && "opacity-70"
                )}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>

                <div
                  className={cn(
                    "text-[10px] mt-1 flex items-center gap-1",
                    isMe ? "justify-end text-black/60" : "text-muted-foreground"
                  )}
                >
                  {isTemp ? (
                    <span>Sending...</span>
                  ) : (
                    <span>
                      {msg.timestamp
                        ? new Date(msg.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : ""}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} className="h-1" />
      </div>
    </div>
  );
};

export default MessageList;