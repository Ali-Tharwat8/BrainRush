import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Users, Database, Terminal, Calendar } from "lucide-react";

export const QuizDetailsDialog = ({ open, onOpenChange, pack, onPlay }) => {
  if (!pack) return null;

  const questionCount = pack._count?.questions || 0;
  const playCount = pack.playCount || 0;
  const category = pack.category || "General";

  const createdDate = pack.creationDate
    ? new Date(pack.creationDate).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : "Unknown";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden gap-0 bg-[#0a0a0a] border border-border text-white shadow-2xl [&>button]:hidden">
        {/* --- HEADER --- */}
        <div className="relative h-48 w-full group overflow-hidden">
          <img
            src={pack.coverUrl || "/defaults/quiz-cover.jpg"}
            alt={pack.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />

          <div className="absolute top-4 left-4 z-10">
            <Badge
              variant="secondary"
              className="uppercase tracking-wider text-[10px] px-2 py-0.5 h-5 font-bold"
            >
              {category}
            </Badge>
          </div>

          <div className="absolute bottom-4 left-6 right-6 z-10">
            <DialogTitle className="text-3xl font-display font-bold text-white shadow-black drop-shadow-md">
              {pack.title}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Mission briefing for {pack.title}
            </DialogDescription>
          </div>
        </div>

        {/* --- STATS GRID --- */}
        <div className="grid grid-cols-2 gap-px bg-white/5 border-y border-white/5">
          <div className="flex items-center gap-3 p-4 bg-[#0a0a0a]">
            <Users className="w-4 h-4 text-neon-purple shrink-0" />
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Architect
              </span>
              <span className="text-sm font-bold truncate">
                {pack.adder?.username || "Unknown"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-[#0a0a0a]">
            <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Created
              </span>
              <span className="text-sm font-bold">{createdDate}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-[#0a0a0a]">
            <Database className="w-4 h-4 text-yellow-500 shrink-0" />
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Questions
              </span>
              <span className="text-sm font-bold">{questionCount}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-[#0a0a0a]">
            <Terminal className="w-4 h-4 text-green-400 shrink-0" />
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Deployments
              </span>
              <span className="text-sm font-bold">{playCount}</span>
            </div>
          </div>
        </div>

        {/* --- BRIEFING --- */}
        <div className="p-6">
          <h4 className="text-xs font-bold text-primary mb-2 flex items-center gap-2 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Mission Briefing
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {pack.description ||
              "No tactical briefing available for this mission. Proceed with caution."}
          </p>
        </div>

        {/* --- ACTIONS --- */}
        <div className="p-6 pt-0 flex gap-3">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="flex-1 border-white/10 hover:bg-white/5 hover:text-white"
          >
            Cancel
          </Button>
          {/* Using Default Variant (Cyan from your Theme) */}
          <Button
            onClick={() => onPlay(pack.id)}
            className="flex-[2] font-bold"
          >
            <Play className="w-4 h-4 mr-2 fill-current" />
            INITIATE MISSION
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
