import { Link } from "react-router-dom";
import {
  Users,
  Sparkles,
  Crown,
  ShoppingBag,
  Flame,
  ArrowRight,
  Frown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { JoinGameDialog } from "@/components/game/JoinGameDialog";
import { CreateGameDialog } from "@/components/game/Hungman/CreateArcadeDialog";
import { useAuth } from "@/context/AuthContext";
import { background } from "@/assets";
import { useNavigate } from "react-router-dom";
import { QuizDetailsDialog } from "@/components/game/Quiz/PackDesign/QuizDetailsDialog";
import { CreateQuizDialog } from "@/components/game/Quiz/CreateQuizDialog";
import { useState } from "react";
import { useboards } from "@/hooks/Admin/useDashboard";
import { useActiveParties } from "@/hooks/dashboard/useParties";
import PartyCard from "@/components/dashboard/PartyCard";

// --- REMOVED STATIC MOCK DATA ARRAYS ---

// --- REUSABLE COMPONENTS ---
const SectionHeader = ({ title, icon: Icon, color }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-500`}>
      <Icon size={24} />
    </div>
    <h2 className="text-2xl font-display font-bold text-white">{title}</h2>
  </div>
);

function formatPlays(num) {
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "m";
  if (num >= 1_000) return (num / 1_000).toFixed(1) + "k";
  return num.toString();
}

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: apiData, isLoading, isError, error } = useboards(); // Added 'error' for debugging

  const [selectedPack, setSelectedPack] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [setupOpen, setSetupOpen] = useState(false);
  const { data: activeParties, Loading, isErrorr } = useActiveParties();
  const handlePackClick = (pack) => {
    setSelectedPack(pack);
    setDetailsOpen(true);
  };

  const handleProceedToSetup = () => {
    setDetailsOpen(false);
    setSetupOpen(true);
  };

  // 1. Loading State
  if (isLoading || Loading) {
    return (
      <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center text-white">
        Loading Dashboard...
      </div>
    );
  }

  // 2. Error State
  if (isError || isErrorr) {
    return (
      <div className="min-h-screen bg-[#0E0C15] flex flex-col gap-2 items-center justify-center text-red-400">
        <p>Failed to load dashboard stats</p>
        <p className="text-sm text-gray-500">
          {error?.response?.data?.message || error.message}
        </p>
      </div>
    );
  }

  // 3. Safety Check (Prevents the crash)
  if (!apiData) {
    return null;
  }

  // 4. Assign Data from API (Use empty arrays as fallback)
  const LEADERBOARD_DATA = apiData.leaderboard || [];
  const BESTSELLERS_DATA = apiData.accessoryPopularity || [];
  const POPULAR_QUIZZES_DATA = apiData.quizPackPopularity || [];

  return (
    <div className="min-h-screen pt-16 bg-[#0E0C15]">
      {/* ============================================================
          HERO SECTION
         ============================================================ */}
      <section className="relative overflow-hidden py-12 px-4 mb-16">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-slide-in">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">
                Welcome to the future of gaming
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground mb-4 leading-tight">
              Your Ultimate
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                {" "}
                Gaming Hub
              </span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Join parties, play trivia games, and compete with players
              worldwide.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              {user ? (
                <>
                  <div className="w-full sm:w-1/2">
                    <CreateGameDialog />
                  </div>
                  <div className="w-full sm:w-1/2">
                    <JoinGameDialog />
                  </div>
                </>
              ) : (
                <Link to="/login">
                  <Button
                    size="lg"
                    className="w-full px-8 bg-neon-cyan text-black hover:bg-neon-cyan/80 font-bold"
                  >
                    Login to Play
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* ============================================================
          ACTIVE PARTIES SECTION (Dynamic)
         ============================================================ */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-2">
                Active Parties
              </h2>
              <p className="text-muted-foreground">
                Join a party and start playing with others
              </p>
            </div>
          </div>

          {/* A. LOADING STATE */}
          {Loading && (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary" />
              <p>Scanning for active signals...</p>
            </div>
          )}

          {/* B. ERROR STATE */}
          {isErrorr && (
            <div className="text-center py-20 bg-red-500/10 rounded-xl border border-red-500/20">
              <p className="text-red-400">
                Failed to load active games. Retrying...
              </p>
            </div>
          )}

          {/* C. EMPTY STATE */}
          {!Loading && !isErrorr && activeParties?.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 bg-white/5 rounded-2xl border border-white/10 border-dashed">
              <div className="bg-black/40 p-4 rounded-full mb-4">
                <Frown className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                No Active Games Found
              </h3>
              <p className="text-muted-foreground max-w-md text-center">
                Looks like it's quiet right now. Be the first to start a party!
              </p>
            </div>
          )}

          {/* D. DATA STATE */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {!Loading &&
              activeParties?.map((party) => (
                <PartyCard key={party.id} party={party} />
              ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          REPORT SECTIONS CONTAINER
         ============================================================ */}
      <div className="container mx-auto max-w-6xl px-4 space-y-20 pb-20">
        {/* REPORT 1: CHAMPION'S LEADERBOARD */}
        <section>
          <SectionHeader
            title="Champions' Leaderboard"
            icon={Crown}
            color="yellow"
          />
          <div className="glass-card bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5 text-gray-400 text-sm uppercase">
                  <tr>
                    <th className="p-4 pl-6">Rank</th>
                    <th className="p-4">Player</th>
                    <th className="p-4 text-right pr-6">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5  ">
                  {LEADERBOARD_DATA.length > 0 ? (
                    LEADERBOARD_DATA.map((player, index) => (
                      <tr
                        key={index}
                        className={`transition-colors ${
                          player.user_id === user.id
                            ? "bg-primary/10 hover:bg-primary/20" // Changed from yellow to cyan
                            : "hover:bg-white/5"
                        }`}
                      >
                        <td className="p-4 pl-6 font-bold text-gray-400">
                          {player.rank == 1 ? (
                            <span className="text-yellow-400 text-xl">🥇</span>
                          ) : player.rank == 2 ? (
                            <span className="text-gray-300 text-xl">🥈</span>
                          ) : player.rank == 3 ? (
                            <span className="text-orange-400 text-xl">🥉</span>
                          ) : (
                            `#${player.rank}`
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={
                                player.avatar ||
                                "https://api.dicebear.com/7.x/avataaars/svg?seed=default"
                              }
                              alt={player.displayName}
                              className="w-10 h-10 rounded-full bg-white/10"
                            />
                            <span className="font-medium text-white">
                              {player.displayName}{" "}
                              {player.user_id === user.id && (
                                <span className="text-sm text-purple-300 font-bold">
                                  (You)
                                </span>
                              )}
                            </span>
                          </div>
                        </td>
                        <td className="p-4 text-right pr-6 font-mono text-violet-400 font-bold">
                          {Number(player.total_score).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="p-8 text-center text-gray-500">
                        No players found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* REPORT 2: SHOP BESTSELLERS */}
        <section>
          <SectionHeader
            title="Trending in Shop"
            icon={ShoppingBag}
            color="blue"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {BESTSELLERS_DATA.map((item) => (
              <div
                key={item.id}
                className="glass-card bg-white/5 border border-white/10 rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300 group"
              >
                {/* LIVE PREVIEW STYLE */}
                <div className="relative rounded-xl overflow-hidden aspect-[4/3] shadow-2xl border border-white/20 mb-4">
                  {/* Background */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${item.background_photo})` }}
                  >
                    <div className="absolute inset-0 bg-black/40" />
                  </div>

                  {/* Frame + Avatar */}
                  <div className="relative z-10 h-full flex flex-col items-center justify-center p-4">
                    <div className="relative w-20 h-20 mb-3">
                      <img
                        src={item.frame_photo}
                        alt="Frame"
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] h-[135%] max-w-none object-contain pointer-events-none z-0"
                      />
                      <img
                        src={
                          item.avatar_photo ||
                          "https://i.pravatar.cc/150?img=60"
                        }
                        alt="Avatar"
                        className="w-full h-full rounded-full object-cover border-2 border-white/50 z-10 relative"
                      />
                    </div>

                    {/* Package Info */}
                    <div className="text-center space-y-1">
                      <h3
                        className="text-lg font-bold leading-tight text-white drop-shadow"
                        style={{
                          fontFamily: item.fontType,
                          color: item.fontColor,
                          textShadow: "0px 2px 4px rgba(0,0,0,0.8)",
                        }}
                      >
                        {item.name}
                      </h3>
                      <div className="text-yellow-400 font-bold text-lg">
                        {(item.price ?? 0).toLocaleString()} Coins
                      </div>
                    </div>

                    {/* SOLD badge */}
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-xs text-white font-semibold border border-white/10">
                      {item.sold} Sold
                    </div>
                  </div>
                </div>

                {/* ACTION */}
                <Button
                  variant="outline"
                  className="w-full border-white/10 hover:bg-white/10 hover:text-white text-gray-300"
                  onClick={() =>
                    navigate("/shop", {
                      state: { writeSearch: true, packageName: item.name },
                    })
                  }
                >
                  View Package
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* REPORT 3: QUIZ PACK POPULARITY INDEX */}
        <section>
          <SectionHeader
            title="Popular Quiz Packs"
            icon={Flame}
            color="orange"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {POPULAR_QUIZZES_DATA.map((quiz) => (
              <div
                key={quiz.id}
                className="relative glass-card bg-white/5 border border-white/10 rounded-xl p-6 
                   hover:bg-white/10 hover:scale-105 transition-transform transition-colors duration-300 cursor-pointer"
                onClick={() => handlePackClick(quiz)}
              >
                {/* Top Info */}
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-medium px-2 py-1 rounded bg-violet-500/20 text-violet-300 border border-violet-500/20">
                    {quiz.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Users size={12} /> {formatPlays(Number(quiz.playCount))}
                  </div>
                </div>

                {/* Title & Creator */}
                <h3 className="font-bold text-white text-lg mb-1 line-clamp-1">
                  {quiz.title}
                </h3>
                <p className="text-sm text-gray-500">
                  by {quiz.adder.username}
                </p>

                {/* Question Count at Bottom Right */}
                <div className="absolute bottom-4 right-4 flex items-center gap-1 text-xs text-gray-400 bg-black/30 px-2 py-1 rounded-lg border border-white/10">
                  <span>{quiz._count.questions}</span>
                  <span className="material-icons text-[14px]">Qs</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <QuizDetailsDialog
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        pack={selectedPack}
        onPlay={handleProceedToSetup}
      />
      <CreateQuizDialog
        open={setupOpen}
        onOpenChange={setSetupOpen}
        pack={selectedPack}
      />
    </div>
  );
};

export default Home;
