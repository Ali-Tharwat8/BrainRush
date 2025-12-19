import {
  Sparkles,
  Lock,
  Ghost,
  Cpu,
  FlaskConical,
  Globe,
  Trophy,
  Film,
  Music,
  Gamepad2,
  BookOpen,
  LayoutGrid,
} from "lucide-react";
import QuizCard from "@/components/game/quiz/PackDesign/QuizCard";
import QuizCarousel from "@/components/game/quiz/PackDesign/QuizCarousel";
import { useAuth } from "@/context/AuthContext";

// Helper to map Categories to Icons
const getCategoryIcon = (category) => {
  const map = {
    Technology: Cpu,
    Science: FlaskConical,
    History: BookOpen,
    Geography: Globe,
    Sports: Trophy,
    Movies: Film,
    Music: Music,
    Gaming: Gamepad2,
    General: LayoutGrid,
  };
  return map[category] || Sparkles;
};

export const LibraryContent = ({
  packs,
  filteredPacks,
  isSearching,
  onPlay,
}) => {
  const { user } = useAuth();

  // A. Empty State
  if (packs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 opacity-50">
        <Ghost className="w-16 h-16 mb-4 text-muted-foreground" />
        <p className="text-white">No missions found.</p>
      </div>
    );
  }

  // B. Search Results View
  if (isSearching) {
    return (
      <div className="space-y-4 animate-fade-in">
        <h2 className="text-xl font-bold text-white">
          Found {filteredPacks.length} results
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPacks.map((pack) => (
            <QuizCard key={pack.id} pack={pack} onPlay={onPlay} />
          ))}
        </div>
      </div>
    );
  }

  // C. Categorized View Logic
  const myPrivatePacks = packs.filter(
    (p) => p.adderId === user?.id && p.publishStatus === "private"
  );
  const publicPacks = packs.filter((p) => p.publishStatus === "public");
  const availableCategories = [...new Set(publicPacks.map((p) => p.category))];

  return (
    <div className="space-y-12 pb-12">
      {/* --- SECTION 1: PUBLIC CATEGORIES --- */}
      {availableCategories.map((category) => {
        const categoryPacks = publicPacks.filter(
          (p) => p.category === category
        );
        if (categoryPacks.length === 0) return null;

        return (
          <QuizCarousel
            key={category}
            title={category}
            icon={getCategoryIcon(category)}
            packs={categoryPacks}
            onPlay={onPlay}
          />
        );
      })}

      {/* --- SECTION 2: PRIVATE ARCHIVES --- */}
      {myPrivatePacks.length > 0 && (
        <div className="pt-8 mt-8 border-t border-white/10 relative">
          {/* FIX: Removed 'uppercase' and 'tracking-widest'. 
                   Now it's just normal text style.
                */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-4 text-xs text-muted-foreground">
            Authorized Personnel Only
          </div>
          <QuizCarousel
            title="Classified Archives (Private)"
            icon={Lock}
            packs={myPrivatePacks}
            onPlay={onPlay}
          />
        </div>
      )}
    </div>
  );
};
