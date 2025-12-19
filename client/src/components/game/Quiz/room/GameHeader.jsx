import { LogOut, Clock, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const GameHeader = ({ round, maxRounds, timeLeft, onLeave }) => {
  const time = timeLeft || 0;
  const isUrgent = time <= 10;
  const isCritical = time <= 5;

  return (
    <header className="h-20 border-b border-white/10 bg-black/60 backdrop-blur-xl flex items-center justify-between px-4 md:px-8 relative z-50 shadow-md rounded-xl">
      {/* LEFT: Round Counter */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-[0.2em]">
          <Target className="w-3 h-3 text-neon-cyan" />
          <span>Mission Round</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-display font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            {round}
          </span>
          <span className="text-sm font-bold text-white/40">/ {maxRounds}</span>
        </div>
      </div>

      {/* CENTER: Timer */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex flex-col items-center">
        <div
          className={cn(
            "flex items-center gap-3 px-6 py-2 rounded-full border-2 font-mono text-2xl font-black transition-all duration-300 shadow-xl",
            isCritical
              ? "border-red-500 bg-red-500/20 text-red-500 shadow-[0_0_30px_rgba(239,68,68,0.6)] animate-pulse scale-110"
              : isUrgent
              ? "border-orange-500 bg-orange-500/10 text-orange-500"
              : "border-neon-cyan/30 bg-black/50 text-neon-cyan shadow-[0_0_15px_rgba(34,211,238,0.2)]"
          )}
        >
          <Clock className={cn("w-6 h-6", isCritical && "animate-bounce")} />
          <span className="tracking-widest">
            {time.toString().padStart(2, "0")}s
          </span>
        </div>
      </div>

      {/* RIGHT: Quit Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onLeave}
        className="text-muted-foreground hover:text-red-400 hover:bg-red-500/10 gap-2 transition-all border border-transparent hover:border-red-500/20"
      >
        <LogOut className="w-4 h-4" />
        <span className="hidden sm:inline font-bold tracking-wider">ABORT</span>
      </Button>
    </header>
  );
};
