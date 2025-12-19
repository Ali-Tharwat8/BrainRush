import { UserPlus, Check, Clock } from "lucide-react";
import { Button }  from "./ui/button";
import { cn } from "../lib/utils";

const UserCard = ({ user, onSendRequest }) => {
  return (
    <div className="glass-card p-4 rounded-xl border border-border/50 hover:border-secondary/30 transition-all duration-300 hover:shadow-[0_0_20px_hsl(var(--secondary)/0.15)] animate-slide-in">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="relative">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-border">
            <img
              src={user.avatar}
              alt={user.username}
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className={cn(
              "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card",
              user.isOnline
                ? "bg-success online-indicator"
                : "bg-muted-foreground"
            )}
          />
        </div>

        {/* User info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-foreground truncate">
            {user.username}
          </h3>
          <p
            className={cn(
              "text-sm",
              user.isOnline ? "text-success" : "text-muted-foreground"
            )}
          >
            {user.isOnline ? "Online" : "Offline"}
          </p>
        </div>

        {/* Action button */}
        {user.requestSent ? (
          <Button variant="outline" size="sm" disabled className="shrink-0">
            <Clock className="w-4 h-4" />
            <span className="hidden sm:inline">Pending</span>
          </Button>
        ) : user.isFriend ? (
          <Button variant="outline" size="sm" disabled className="shrink-0">
            <Check className="w-4 h-4" />
            <span className="hidden sm:inline">Friends</span>
          </Button>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onSendRequest(user.id)}
            className="shrink-0"
          >
            <UserPlus className="w-4 h-4" />
            <span className="hidden sm:inline">Add</span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default UserCard;
