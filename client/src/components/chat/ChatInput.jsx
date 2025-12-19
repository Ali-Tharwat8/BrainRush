import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const ChatInput = ({ onSend }) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="glass-card border-t border-border/50 px-4 py-4 sticky bottom-0 z-10">
      <div className="container mx-auto max-w-4xl flex gap-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type a message..."
          className="flex-1 h-12 px-4 rounded-xl bg-muted/50 border border-border/50 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground"
        />
        <Button
          variant="gaming"
          size="icon"
          className="h-12 w-12 shrink-0"
          onClick={handleSend}
          disabled={!text.trim()}
        >
          <Send className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default ChatInput;