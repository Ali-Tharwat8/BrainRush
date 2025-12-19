import { useGameHistory } from "@/hooks/games/useGameHistory";
import { HistoryCard } from "@/components/Profile/history/HistoryCard";
import { Loader2, ScrollText, Ghost } from "lucide-react";

const HistoryTab = () => {
  const { data: history, isLoading } = useGameHistory();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-violet-400">
        <Loader2 className="w-8 h-8 animate-spin mb-4" />
        <p className="font-mono text-sm">Retrieving mission logs...</p>
      </div>
    );
  }

  if (!history || history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500 border border-white/5 rounded-xl bg-white/5 border-dashed">
        <Ghost className="w-10 h-10 mb-3 opacity-50" />
        <p className="text-lg font-medium text-gray-400">No History Found</p>
        <p className="text-sm">Play a game to start your legend.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 pr-2 max-h-[500px] overflow-y-auto custom-scrollbar">
      {history.map((game) => (
        <HistoryCard key={game.id} game={game} />
      ))}

      <div className="text-center pt-4 pb-2">
        <p className="text-xs text-gray-500 uppercase tracking-widest flex items-center justify-center gap-2">
          <ScrollText className="w-3 h-3" /> End of Log
        </p>
      </div>
    </div>
  );
};

export default HistoryTab;
