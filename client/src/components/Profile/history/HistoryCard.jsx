import { Trophy, Calendar, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Native Time Ago Helper (Reused)
const timeAgo = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000); // seconds

  if (diff < 60) return "Just now";
  const mins = Math.floor(diff / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

export const HistoryCard = ({ game }) => {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/30 transition-all group">
      {/* Left: Game Info */}
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            game.gameType === "Quiz"
              ? "bg-purple-500/20 text-purple-400"
              : "bg-orange-500/20 text-orange-400"
          }`}
        >
          <Trophy className="w-6 h-6" />
        </div>

        <div>
          <h4 className="font-bold text-white text-lg">{game.name}</h4>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" /> {timeAgo(game.date)}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" /> Host: {game.host}
            </span>
          </div>
        </div>
      </div>

      {/* Right: Score & Type */}
      <div className="text-right">
        <div className="font-mono text-xl font-bold text-neon-cyan">
          {game.myScore} pts
        </div>
        <Badge variant="outline" className="mt-1 border-white/20 text-xs">
          {game.gameType}
        </Badge>
      </div>
    </div>
  );
};

export default HistoryCard;
