import React, { useState } from "react";
import { Loader2, Plus, Lock, Globe, ShieldCheck } from "lucide-react";
import { useGamesLibrary } from "@/hooks/games/useGamesLibrary";
import { Button } from "@/components/ui/button";

// --- IMPORTS FOR PACK CREATION ---
import QuizForm from "@/components/Moderator/QuizForm";

// --- IMPORTS FOR PARTY CREATION (Restored) ---
import { QuizDetailsDialog } from "@/components/game/Quiz/PackDesign/QuizDetailsDialog";
import { CreateQuizDialog } from "@/components/game/quiz/CreateQuizDialog";

// --- SUB-COMPONENT: Pack Card ---
const PackCard = ({ pack, onClick }) => (
  <div
    onClick={() => onClick(pack)}
    className="group relative flex-shrink-0 w-64 h-80 bg-[#1A1821] border border-white/10 rounded-xl overflow-hidden hover:border-neon-purple/50 transition-all cursor-pointer hover:-translate-y-1 hover:shadow-lg"
  >
    {/* Image */}
    <div className="h-40 w-full relative">
      <img
        src={pack.coverUrl || "https://via.placeholder.com/400"}
        alt={pack.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1821] to-transparent" />

      {/* Badge */}
      <div className="absolute top-2 right-2 px-2 py-1 rounded-md bg-black/60 backdrop-blur-md text-xs font-bold text-white flex items-center gap-1 border border-white/10">
        {pack.publishStatus === "official" && (
          <ShieldCheck className="w-3 h-3 text-yellow-400" />
        )}
        {pack.publishStatus === "private" && (
          <Lock className="w-3 h-3 text-gray-400" />
        )}
        {pack.publishStatus === "public" && (
          <Globe className="w-3 h-3 text-blue-400" />
        )}
        <span>{pack._count?.questions || 0} Qs</span>
      </div>
    </div>

    {/* Content */}
    <div className="p-4 flex flex-col h-40">
      <h3 className="text-white font-bold text-lg mb-1 truncate group-hover:text-neon-purple transition-colors">
        {pack.title}
      </h3>
      <p className="text-gray-400 text-xs line-clamp-2 mb-3 h-8">
        {pack.description}
      </p>

      <div className="flex items-center gap-2 mt-auto">
        <img
          src={
            pack.adder?.userProfile?.avatarUrl ||
            "https://via.placeholder.com/30"
          }
          alt="Avatar"
          className="w-6 h-6 rounded-full border border-white/10"
        />
        <span className="text-xs text-gray-500 truncate max-w-[120px]">
          {pack.adder?.username || "Unknown"}
        </span>
      </div>
    </div>
  </div>
);

// --- SUB-COMPONENT: Category Row ---
const CategoryRow = ({ title, packs, onPackClick }) => {
  if (!packs || packs.length === 0) return null;
  return (
    <div className="mb-10 animate-fadeInUp">
      <h2 className="text-2xl font-display font-bold text-white mb-4 pl-1 border-l-4 border-neon-purple">
        {title}
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar px-1">
        {packs.map((pack) => (
          <PackCard key={pack.id} pack={pack} onClick={onPackClick} />
        ))}
      </div>
    </div>
  );
};

// --- MAIN PAGE ---
const QuizLibrary = () => {
  const { loading, library } = useGamesLibrary();

  // State 1: Creating a New Pack (Form)
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // State 2: Playing a Pack (Party Flow)
  const [selectedPack, setSelectedPack] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false); 
  const [setupOpen, setSetupOpen] = useState(false); 

  // --- HANDLERS ---

  // 1. Click a Card -> Open Briefing
  const handlePackClick = (pack) => {
    setSelectedPack(pack);
    setDetailsOpen(true);
  };

  // 2. Click "Initiate" in Briefing -> Open Setup
  const handleProceedToSetup = () => {
    setDetailsOpen(false);
    setSetupOpen(true);
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center bg-[#0E0C15]">
        <Loader2 className="w-10 h-10 animate-spin text-neon-purple" />
      </div>
    );

  return (
    <div className="min-h-screen pt-24 pb-8 px-6 bg-[#0E0C15] overflow-x-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center mb-10 max-w-[1400px] mx-auto relative z-10">
        <div>
          <h1 className="text-4xl font-display font-bold text-white mb-2">
            Quiz Library
          </h1>
          <p className="text-gray-400">
            Select a mission pack or design your own challenge.
          </p>
        </div>
        <Button
          onClick={() => setIsCreateOpen(true)}
          className="bg-neon-purple hover:bg-neon-purple/80 text-white font-bold px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)] flex items-center gap-2 transition-all hover:scale-105"
        >
          <Plus size={20} /> Create Pack
        </Button>
      </div>

      {/* Library Rows */}
      <div className="max-w-[1400px] mx-auto space-y-12 relative z-10">
        {/* A. My Private Drafts */}
        {library.myDrafts.length > 0 && (
          <CategoryRow
            title="My Drafts"
            packs={library.myDrafts}
            onPackClick={handlePackClick}
          />
        )}

        {/* B. Official Packs */}
        {Object.entries(library.official).map(([category, packs]) => (
          <CategoryRow
            key={`${category}`}
            title={`${category}`}
            packs={packs}
            onPackClick={handlePackClick}
          />
        ))}

        {/* C. Community Packs */}
        {Object.entries(library.community).map(([category, packs]) => (
          <CategoryRow
            key={`${category}`}
            title={`${category}`}
            packs={packs}
            onPackClick={handlePackClick}
          />
        ))}

        {/* Empty State */}
        {Object.keys(library.official).length === 0 &&
          Object.keys(library.community).length === 0 &&
          library.myDrafts.length === 0 && (
            <div className="text-center py-20 text-gray-500 bg-white/5 rounded-2xl border border-white/10">
              <p>No packs found. Be the first to create one!</p>
            </div>
          )}
      </div>

      {/* --- MODALS --- */}

      {/* 1. Create Pack Form (New) */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-4xl h-[90vh]">
            <QuizForm
              onClose={() => setIsCreateOpen(false)}
              initialData={null}
              isPlayerMode={true}
            />
          </div>
        </div>
      )}

      {/* 2. Pack Details / Briefing (Restored) */}
      <QuizDetailsDialog
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        pack={selectedPack}
        onPlay={handleProceedToSetup} 
      />

      {/* 3. Party Setup / Config (Restored) */}
      <CreateQuizDialog
        open={setupOpen}
        onOpenChange={setSetupOpen}
        pack={selectedPack}
      />
    </div>
  );
};

export default QuizLibrary;
