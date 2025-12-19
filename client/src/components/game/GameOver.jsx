import { Trophy, ArrowRight, Coins, Medal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const GameOver = ({ leaderboard, nextRoomCode, onPlayAgain }) => {
  // 1. Safety Check & Sort
  // Backend sends it sorted, but we ensure it here just in case.
  const safeLeaderboard = (leaderboard || []).sort((a, b) => b.score - a.score);
  const mvp = safeLeaderboard.length > 0 ? safeLeaderboard[0] : null;

  return (
    <div className="w-full max-w-2xl mx-auto animate-in zoom-in-95 duration-500 p-4 min-h-[80vh] flex items-center">
      <Card className="w-full border-neon-purple/50 bg-black/80 backdrop-blur-xl shadow-[0_0_50px_-10px_rgba(168,85,247,0.3)]">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-3xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-purple uppercase">
            Mission Complete
          </CardTitle>
          <p className="text-muted-foreground text-sm uppercase tracking-widest">
            Final Results
          </p>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* --- 🥇 MVP SPOTLIGHT (Rank 1) --- */}
          {mvp && (
            <div className="flex flex-col items-center justify-center space-y-4 py-4">
              <div className="relative">
                <div className="absolute -inset-4 bg-yellow-500/20 rounded-full blur-xl animate-pulse" />

                {/* MVP AVATAR */}
                <div className="relative w-28 h-28 z-10">
                  <img
                    src={
                      mvp.avatarUrl ||
                      "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg"
                    }
                    alt="Winner"
                    className="w-full h-full rounded-full object-cover border-4 border-yellow-500 z-20 shadow-[0_0_20px_rgba(234,179,8,0.5)]"
                  />
                  {/* {mvp.framePhoto && (
                    <img
                      src={mvp.framePhoto}
                      className="absolute -inset-2 w-[115%] h-[115%] object-contain z-0 pointer-events-none"
                      alt="Frame"
                    />
                  )} */}
                </div>

                <div className="absolute -bottom-3 -right-3 bg-black/90 border border-yellow-500 rounded-full p-2.5 z-20 shadow-lg">
                  <Trophy className="w-6 h-6 text-yellow-500" />
                </div>
              </div>

              <div className="text-center relative z-10">
                <h2
                  className="text-3xl font-bold text-white drop-shadow-md"
                  style={{ color: mvp.fontColor, fontFamily: mvp.fontType }}
                >
                  {mvp.displayName || mvp.username}
                </h2>
                {mvp.reward > 0 && (
                  <div className="flex items-center justify-center gap-2 text-yellow-400 mt-2 bg-yellow-400/10 px-4 py-1 rounded-full border border-yellow-400/20 mx-auto w-fit">
                    <Coins className="w-4 h-4" />
                    <span className="font-mono font-bold">
                      +{mvp.reward} Gold
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          <Separator className="bg-white/10" />

          {/* --- 📋 FULL LEADERBOARD --- */}
          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
            {safeLeaderboard.map((p, i) => {
              // 🧠 TIE LOGIC
              // Compare my score with the MVP (Rank 1), 2nd place, etc.
              // If I have the same score as the person at Index 0, I am ALSO Rank 1 (Gold).

              let RankIcon = null;
              let isWinner = false;

              // Check for Gold (Matches MVP Score)
              if (p.score === safeLeaderboard[0]?.score) {
                RankIcon = (
                  <Medal className="w-6 h-6 text-yellow-500 drop-shadow-md" />
                );
                isWinner = true;
              }
              // Check for Silver (Matches 2nd distinct score)
              else if (
                safeLeaderboard[1] &&
                p.score === safeLeaderboard[1].score
              ) {
                RankIcon = (
                  <Medal className="w-6 h-6 text-gray-300 drop-shadow-md" />
                );
              }
              // Check for Bronze (Matches 3rd distinct score)
              else if (
                safeLeaderboard[2] &&
                p.score === safeLeaderboard[2].score
              ) {
                RankIcon = (
                  <Medal className="w-6 h-6 text-amber-600 drop-shadow-md" />
                );
              }

              // Data Extraction
              const displayName = p.displayName || p.username;
              const avatar = p.avatarUrl;
              const frame = p.framePhoto;

              return (
                <div
                  key={p.username || i}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                    isWinner
                      ? "bg-gradient-to-r from-yellow-500/10 to-transparent border-yellow-500/30"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* RANK COLUMN */}
                    <div className="w-8 flex justify-center shrink-0">
                      {RankIcon || (
                        <span className="font-mono font-bold text-muted-foreground/50 text-sm">
                          #{i + 1}
                        </span>
                      )}
                    </div>

                    {/* AVATAR + NAME */}
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 shrink-0">
                        <img
                          src={
                            avatar ||
                            "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg"
                          }
                          className="w-full h-full rounded-full object-cover bg-black/50"
                          alt=""
                        />
                        {/* {frame && (
                          <img
                            src={frame}
                            className="absolute inset-0 w-full h-full object-contain scale-125"
                            alt=""
                          />
                        )} */}
                      </div>

                      <div className="flex flex-col">
                        <span
                          className={`font-bold text-sm ${
                            isWinner ? "text-white" : "text-white/80"
                          }`}
                          style={{ color: p.fontColor, fontFamily: p.fontType }}
                        >
                          {displayName}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          @{p.username}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* SCORE COLUMN */}
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-lg font-black font-mono tracking-tighter text-white">
                      {p.score}
                    </span>
                    {p.reward > 0 && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-neon-cyan">
                        <Coins className="w-3 h-3" /> +{p.reward}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* --- 🚀 ACTION BUTTONS --- */}
          <div className="pt-4 flex w-full">
            <Button
              size="lg"
              onClick={() => onPlayAgain && onPlayAgain(nextRoomCode)}
              disabled={!nextRoomCode}
              className="w-full h-14 text-lg bg-neon-cyan text-black hover:bg-neon-cyan/80 font-bold shadow-[0_0_20px_rgba(34,211,238,0.4)] disabled:opacity-50 disabled:shadow-none transition-all"
            >
              {nextRoomCode ? "NEXT MISSION" : "GENERATING..."}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
