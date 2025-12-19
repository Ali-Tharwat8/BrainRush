import { Play, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge"; // Ensure you have this imported

const QuizCard = ({ pack, compact = false, onPlay }) => {
  return (
    <div
      onClick={() => onPlay(pack.id)}
      className={`block glass-card rounded-2xl overflow-hidden border border-border/50 hover:border-neon-cyan/50 transition-all duration-300 group cursor-pointer bg-black/40 ${
        compact ? "min-w-[280px]" : ""
      }`}
    >
      {/* --- IMAGE HEADER --- */}
      <div className={`relative ${compact ? "h-36" : "h-48"} overflow-hidden`}>
        <img
          src={pack.coverUrl || "/defaults/quiz-cover.jpg"}
          alt={pack.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Creator Badge */}
        {pack.adder && (
          <div className="absolute top-3 left-3 flex items-center gap-2 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/10">
            <img
              src={
                pack.adder.userProfile?.avatarUrl ||
                "https://github.com/shadcn.png"
              }
              alt={pack.adder.username}
              className="w-4 h-4 rounded-full object-cover"
            />
            <span className="text-xs font-medium text-white">
              {pack.adder.username}
            </span>
          </div>
        )}
      </div>

      {/* --- CONTENT --- */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-lg text-white mb-1 line-clamp-1 group-hover:text-neon-cyan transition-colors">
          {pack.title}
        </h3>
        {!compact && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {pack.description || "No description provided."}
          </p>
        )}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            {/* FIX 2: Dynamic Play Count */}
            <span className="flex items-center gap-1">
              <Play className="w-3 h-3 text-neon-cyan" />
              {pack.playCount || 0}
            </span>
            {/* Dynamic Question Count */}
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3 text-neon-purple" />
              {pack._count?.questions || 0} Qs
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizCard;
