// // src/hooks/moderator/useWordBank.js
// import React, { createContext, useContext, useState } from 'react';
// import { MOCK_WORDS } from '../../mockWords';

// // 1. Create Context
// const WordBankContext = createContext();

// // 2. Create Provider
// export const WordBankProvider = ({ children }) => {
//   const [words, setWords] = useState(MOCK_WORDS);

//   // --- Actions ---

//   const addWord = async (payload) => {
//     await new Promise(resolve => setTimeout(resolve, 800));
    
//     if (words.some(w => w.word === payload.word)) {
//       throw new Error("Word already exists");
//     }

//     const newWord = {
//       id: Date.now().toString(),
//       ...payload
//     };

//     setWords(prev => [newWord, ...prev]);
//   };

//   const editWord = async ({ oldWord, payload }) => {
//     await new Promise(resolve => setTimeout(resolve, 800));

//     setWords(prev =>
//       prev.map(w =>
//         w.word === oldWord ? { ...w, ...payload } : w
//       )
//     );
//   };

//   const deleteWord = async (wordText) => {
//     await new Promise(resolve => setTimeout(resolve, 800));
//     setWords(prev => prev.filter(w => w.word !== wordText));
//   };

//   return React.createElement(
//     WordBankContext.Provider,
//     {
//       value: {
//         words,
//         addWord,
//         editWord,
//         deleteWord
//       }
//     },
//     children
//   );
// };

// // 3. Custom Hooks

// export const useWords = () => {
//   const context = useContext(WordBankContext);
//   if (!context) {
//     throw new Error("useWords must be used within WordBankProvider");
//   }
//   return { data: context.words, isLoading: false };
// };

// export const useAddWord = () => {
//   const context = useContext(WordBankContext);
//   return {
//     mutateAsync: context.addWord,
//     status: 'idle'
//   };
// };

// export const useEditWord = () => {
//   const context = useContext(WordBankContext);
//   return {
//     mutateAsync: context.editWord,
//     status: 'idle'
//   };
// };

// export const useDeleteWord = () => {
//   const context = useContext(WordBankContext);
//   return {
//     mutate: (word, options) => {
//       context.deleteWord(word).then(() => {
//         if (options?.onSuccess) options.onSuccess();
//       });
//     }
//   };
// };





import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios"; // Your configured axios instance
import { toast } from "sonner";

// --- 1. FETCH WORDS HOOK ---
export const useWords = (filters = {}) => {
  const { search, difficulty } = filters;

  return useQuery({
    // Unique key: simple changes here trigger a re-fetch automatically
    queryKey: ["word-bank", search, difficulty],
    
    queryFn: async () => {
      // Build the URL query string (e.g., ?search=APPLE&difficulty=Hard)
      const params = new URLSearchParams();
      
      if (search) params.append("search", search);
      if (difficulty && difficulty !== "All") params.append("difficulty", difficulty);

      const response = await api.get(`/moderatorWordBank?${params.toString()}`);
      return response.data;
    },
    
    // // Keep data fresh for 1 minute, prevent unnecessary reloading
    // staleTime: 60 * 1000, 
    // // If request fails, don't retry 3 times (default), just fail once
    // retry: 1,

        // staleTime: 5 * 60 * 1000,  // added
    refetchOnWindowFocus: false,   // added
    retry: false,                  // added
  });
};

// --- 2. ADD WORD HOOK ---
export const useAddWord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload) => {
      // payload structure: { word: "TEST", difficulty: "Medium" }
      const response = await api.post("/moderatorWordBank/", payload);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Word added successfully!");
      // Refetch the list immediately so the new word appears
      queryClient.invalidateQueries(["word-bank"]);
    },
    onError: (error) => {
      // Throw error so your Form component can catch it and set setError()
      throw new Error(error.response?.data?.message || "Failed to add word");
    }
  });
};

// --- 3. EDIT WORD HOOK ---
export const useEditWord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, payload }) => {
      // payload structure: { word: "NEWTEXT", difficulty: "Hard" }
      const response = await api.patch(`/moderatorWordBank/${id}`, payload);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Word updated successfully!");
      queryClient.invalidateQueries(["word-bank"]);
    },
    onError: (error) => {
      throw new Error(error.response?.data?.message || "Failed to edit word");
    }
  });
};

// --- 4. DELETE WORD HOOK ---
export const useDeleteWord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      await api.delete(`/moderatorWordBank/${id}`);
    },
    onSuccess: () => {
      toast.success("Word deleted.");
      queryClient.invalidateQueries(["word-bank"]);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to delete word");
    }
  });
};
