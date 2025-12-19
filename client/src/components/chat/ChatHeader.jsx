import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SVGButton from "@/components/SVGButton";
import { cn } from "@/lib/utils";

const ChatHeader = ({ friend }) => {
  const name = friend?.username || "Unknown User";
  const avatar =
    friend?.avatarUrl ||
    "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";
  const isOnline = friend?.isOnline || false;

  return (
    <div className="glass-card border-b border-border/50 px-4 py-3 sticky top-0 z-10">
      <div className="container mx-auto max-w-4xl flex items-center gap-4">
        <Link to="/friends">
          <SVGButton variant="SVG">
            <ArrowLeft className="w-5 h-5" />
          </SVGButton>
        </Link>

        <div className="relative">
          <img
            src={avatar}
            alt={name}
            className="w-10 h-10 rounded-full border-2 border-border object-cover"
          />
          <div
            className={cn(
              "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card",
              isOnline
                ? "bg-success shadow-[0_0_8px_#22c55e]"
                : "bg-muted-foreground"
            )}
          />
        </div>

        <div>
          <h2 className="font-display font-semibold text-foreground">{name}</h2>
          <p
            className={cn(
              "text-xs",
              isOnline ? "text-success" : "text-muted-foreground"
            )}
          >
            {isOnline ? "Online" : "Offline"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;