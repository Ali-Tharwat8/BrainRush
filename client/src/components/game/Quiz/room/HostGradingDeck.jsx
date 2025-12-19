import { Check, X, Gavel, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";

export const HostGradingDeck = ({ players, onGrade, correctAnswer }) => {
  const playerList = Object.entries(players || {}).sort((a, b) => {
    // Sort: Ungraded answers first, then alphabetical
    const aGraded = !!a[1].gradingStatus;
    const bGraded = !!b[1].gradingStatus;
    if (aGraded === bGraded) return 0;
    return aGraded ? 1 : -1;
  });

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-fade-in">
      {/* --- ANSWER KEY --- */}
      <Card className="p-4 bg-neon-purple/10 border-neon-purple/50 shadow-[0_0_20px_rgba(168,85,247,0.2)] flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neon-purple/20 rounded-lg">
            <Gavel className="w-6 h-6 text-neon-purple" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-neon-purple tracking-widest uppercase mb-1">
              JUDGMENT ZONE
            </h3>
            <p className="text-muted-foreground text-sm">
              Validate answers against the key.
            </p>
          </div>
        </div>

        <div className="flex-1 w-full md:w-auto bg-black/60 border border-white/10 rounded-lg p-3 text-center md:text-right">
          <span className="text-xs text-muted-foreground block mb-1">
            TARGET ANSWER
          </span>
          <span className="text-xl md:text-2xl font-bold text-white tracking-wide font-display">
            {correctAnswer || "Loading Key..."}
          </span>
        </div>
      </Card>

      {/* --- PLAYER LIST --- */}
      <ScrollArea className="flex-1 w-full pr-4 -mr-4 max-h-[flex-1]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
          {playerList.map(([username, data]) => {
            const isGraded = !!data.gradingStatus;
            const hasAnswer = !!data.answer;
            const displayName = data.displayName || username;
            const avatar =
              data.avatarUrl ||
              "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";

            return (
              <div
                key={username}
                className={`relative p-4 rounded-xl border transition-all duration-300 group ${
                  data.gradingStatus === "CORRECT"
                    ? "border-green-500/50 bg-green-900/10"
                    : data.gradingStatus === "WRONG"
                    ? "border-red-500/50 bg-red-900/10"
                    : "border-white/10 bg-black/40 hover:border-neon-cyan/50"
                }`}
              >
                {/* Status Badge */}
                {isGraded && (
                  <div className="absolute top-3 right-3 z-10">
                    <Badge
                      className={
                        data.gradingStatus === "CORRECT"
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-red-600 hover:bg-red-700"
                      }
                    >
                      {data.gradingStatus}
                    </Badge>
                  </div>
                )}

                {/* VISUAL IDENTITY (Avatar + Name) */}
                <div className="mb-4 flex items-center gap-3">
                  {/* AVATAR + FRAME */}
                  <div className="relative w-12 h-12 shrink-0">
                    <img
                      src={avatar}
                      alt={username}
                      className="w-full h-full rounded-full object-cover bg-black border border-white/10"
                    />
                    {data.framePhoto && (
                      <img
                        src={data.framePhoto}
                        className="absolute inset-0 w-full h-full object-contain scale-125 pointer-events-none"
                        alt="Frame"
                      />
                    )}
                  </div>

                  <div className="flex flex-col min-w-0">
                    {/* Custom Font + Color Name */}
                    <span
                      className="font-bold text-lg truncate"
                      style={{
                        color: data.fontColor || "#ffffff",
                        fontFamily: data.fontType || "inherit",
                      }}
                    >
                      {displayName}
                    </span>
                    <span className="text-xs text-muted-foreground truncate">
                      @{username}
                    </span>
                  </div>
                </div>

                {/* Answer Display */}
                <div
                  className={`p-4 rounded-lg mb-4 border min-h-[80px] flex items-center justify-center text-center ${
                    hasAnswer
                      ? "bg-white/5 border-white/10"
                      : "bg-black/20 border-white/5 border-dashed"
                  }`}
                >
                  {hasAnswer ? (
                    <span className="text-xl font-mono text-neon-cyan break-words leading-tight">
                      {data.answer}
                    </span>
                  ) : (
                    <div className="flex flex-col items-center text-muted-foreground/40">
                      <AlertCircle className="w-5 h-5 mb-1" />
                      <span className="text-xs italic uppercase">
                        No Answer
                      </span>
                    </div>
                  )}
                </div>

                {/* Grading Controls */}
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="h-10 border-green-500/30 text-green-500 hover:bg-green-500 hover:text-white transition-colors"
                    onClick={() => onGrade(username, true)}
                    disabled={!hasAnswer}
                  >
                    <Check className="w-4 h-4 mr-2" /> CORRECT
                  </Button>

                  <Button
                    variant="outline"
                    className="h-10 border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                    onClick={() => onGrade(username, false)}
                    disabled={false} // Can fail non-answers
                  >
                    <X className="w-4 h-4 mr-2" /> WRONG
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};
