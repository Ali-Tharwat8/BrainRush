import { Search, Plus, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export const LibraryHeader = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
      <div>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
          Mission Control
        </h1>
        <p className="text-muted-foreground text-lg">
          Select a training module or deploy a new operation.
        </p>
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto">
        {/* REPLACED: Arcade Button -> Create Pack Button */}
        <Button
          className="h-12 px-6 font-bold bg-neon-purple text-white hover:bg-neon-purple/80 shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all"
          onClick={() => console.log("TODO: Open CreatePackDialog")}
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Quiz Pack
        </Button>
      </div>
    </div>
  );
};
