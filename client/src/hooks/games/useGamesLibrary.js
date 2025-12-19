import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";
import api from "@/lib/axios";
import { usePartyMutations } from "@/hooks/games/usePartyMutations";

export const useGamesLibrary = () => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const { createPartyMutation } = usePartyMutations();
  const savedConfig = location.state?.gameConfig;

  // 1 Fetch grouped data from backend
  const { data, isLoading } = useQuery({
    queryKey: ["quiz-library"],
    queryFn: async () => {
      const res = await api.get("/quiz/packs");
      return res.data.data;
    },
  
  });

  // 2 Default structure
  const rawLibrary = data || { myDrafts: [], official: {}, community: {} };

  // 3 Normalize author info 
  const normalizePack = (pack) => ({
    ...pack,
    author: {
      id: pack.author?.id,
      username: pack.author?.username,
      displayName: pack.author?.displayName,
      avatarUrl: pack.author?.avatarUrl,
      framePhoto: pack.author?.framePhoto,
      fontType: pack.author?.fontType,
      fontColor: pack.author?.fontColor
    }
  });

  const normalizeGroup = (group) => {
    const result = {};
    Object.entries(group).forEach(([cat, packs]) => {
      result[cat] = packs.map(normalizePack);
    });
    return result;
  };

  // 4 Search + normalized data
  const library = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filterList = (list) =>
      list
        .filter(p => !q || p.title.toLowerCase().includes(q))
        .map(normalizePack);

    const filterGroup = (group) => {
      const result = {};
      Object.entries(group).forEach(([cat, packs]) => {
        const filtered = packs.filter(p =>
          !q || p.title.toLowerCase().includes(q)
        );
        if (filtered.length) {
          result[cat] = filtered.map(normalizePack);
        }
      });
      return result;
    };

    return {
      myDrafts: filterList(rawLibrary.myDrafts),
      official: filterGroup(rawLibrary.official),
      community: filterGroup(rawLibrary.community)
    };
  }, [searchQuery, rawLibrary]);

  // 5 Play handler
  const handlePlay = (packId) => {
    toast.loading("Initializing Mission Protocol...");

    createPartyMutation.mutate(
      {
        name: savedConfig?.name || "Quiz Session",
        maxPlayers: savedConfig?.maxPlayers || 8,
        type: savedConfig?.type || "public",
        gameType: "Quiz",
        quizPackId: packId
      },
      {
        onSettled: () => toast.dismiss()
      }
    );
  };

  return {
    loading: isLoading,
    library,
    searchQuery,
    setSearchQuery,
    savedConfig,
    handlePlay
  };
};
