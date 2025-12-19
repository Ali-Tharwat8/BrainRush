






// import React, { useState, useEffect } from "react";
// import { Plus, BookOpen, AlertTriangle } from "lucide-react";
// import { Button } from "../../components/ui/button";
// import AllWordsView from "../../components/Moderator/AllWordsView";
// import WordForm from "../../components/Moderator/WordForm";
// import { useLocation } from "react-router-dom";
// import { useWords, useDeleteWord } from "../../hooks/moderator/useWordBankMutations";

// const ModWordBank = () => {
//   const location = useLocation();
//   const [activeTab, setActiveTab] = useState("all");
//   const [searchQuery, setSearchQuery] = useState("");
//   // No difficulty state here

//   const [editingWord, setEditingWord] = useState(null);
//   const [wordToDelete, setWordToDelete] = useState(null);

//   const { data: words = [], isLoading } = useWords({ 
//     search: searchQuery 
//   }); 

//   const deleteWordMutation = useDeleteWord();

//   useEffect(() => {
//     if (location.state?.openAddForm) {
//       setActiveTab("add");
//       window.history.replaceState({}, document.title);
//     }
//   }, [location.state]);

//   const handleEditClick = (wordObj) => {
//     setEditingWord(wordObj);
//     setActiveTab("edit");
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleFormCancel = () => {
//     setEditingWord(null);
//     setActiveTab("all");
//   };

//   const handleConfirmDelete = () => {
//     if (!wordToDelete) return;
//     deleteWordMutation.mutate(wordToDelete.id, {
//       onSuccess: () => {
//         setWordToDelete(null);
//       }
//     });
//   };

//   return (
//     <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
//           <div>
//             <h1 className="text-4xl font-display font-bold text-white mb-2 flex items-center gap-3">
//               <BookOpen className="text-violet-500" /> Word Bank
//             </h1>
//             <p className="text-gray-400">
//               Manage the global dictionary for Wordle and other word games.
//             </p>
//           </div>

//           {activeTab === "all" && (
//             <Button onClick={() => setActiveTab("add")} className="gap-2 bg-violet-600 hover:bg-violet-700 text-white">
//               <Plus size={20} /> Add Word
//             </Button>
//           )}
//         </div>

//         {/* Content Area */}
//         {activeTab === "all" && (
//           <AllWordsView
//             words={words}
//             isLoading={isLoading}
//             searchQuery={searchQuery}
//             setSearchQuery={setSearchQuery}
//             onEdit={handleEditClick}
//             onDelete={setWordToDelete}
//           />
//         )}

//         {(activeTab === "add" || activeTab === "edit") && (
//           <WordForm
//             isEdit={activeTab === 'edit'}
//             onCancel={handleFormCancel}
//             editingWord={editingWord}
//           />
//         )}
//       </div>

//       {/* Delete Confirmation Modal */}
//       {!!wordToDelete && (
//         <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
//           <div className="glass-card p-6 rounded-2xl border border-white/10 bg-[#1A1821] max-w-sm w-full text-center animate-scaleIn shadow-2xl">
//             <div className="mx-auto w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mb-4 text-red-500">
//               <AlertTriangle size={24} />
//             </div>
//             <h3 className="text-xl font-bold text-white mb-2">Delete Word?</h3>
//             <p className="text-gray-400 mb-6">
//                Are you sure you want to delete <span className="text-white font-mono font-bold">"{wordToDelete.word}"</span>?
//             </p>
//             <div className="flex justify-center gap-3">
//               <button
//                 onClick={() => setWordToDelete(null)}
//                 className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors font-medium border border-white/10"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleConfirmDelete}
//                 disabled={deleteWordMutation.isPending}
//                 className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-colors shadow-lg shadow-red-600/20 disabled:opacity-50"
//               >
//                 {deleteWordMutation.isPending ? "Deleting..." : "Delete"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ModWordBank;








import React, { useState, useEffect } from "react";
import { Plus, BookOpen, AlertTriangle } from "lucide-react";
import { Button } from "../../components/ui/button";
import AllWordsView from "../../components/Moderator/AllWordsView";
import WordForm from "../../components/Moderator/WordForm";
import { useLocation } from "react-router-dom";
// IMPORT THE NEW HOOK
import { useWordBankMutations } from "../../hooks/moderator/useWordBankMutations";

const ModWordBank = () => {
  const location = useLocation();
  
  // --- UI STATE ---
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingWord, setEditingWord] = useState(null);
  const [wordToDelete, setWordToDelete] = useState(null);

  // --- DATA & MUTATIONS ---
  // 1. Get the query and mutation handles from our new hook
  const { useWordsQuery, deleteWordMutation } = useWordBankMutations();

  // 2. Fetch Data (Pass search query)
  const { data: words = [], isLoading } = useWordsQuery({ 
    search: searchQuery 
  }); 

  // --- EFFECTS ---
  // Handle navigation from other pages (e.g. "Add Word" button on Dashboard)
  useEffect(() => {
    if (location.state?.openAddForm) {
      setActiveTab("add");
      // Clean up state so refresh doesn't reopen it
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // --- HANDLERS ---

  const handleEditClick = (wordObj) => {
    setEditingWord(wordObj);
    setActiveTab("edit");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFormCancel = () => {
    setEditingWord(null);
    setActiveTab("all");
  };

  const handleConfirmDelete = () => {
    if (!wordToDelete) return;

    // Use the mutation from our custom hook
    deleteWordMutation.mutate(wordToDelete.id, {
      onSuccess: () => {
        setWordToDelete(null); // Close modal on success
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-display font-bold text-white mb-2 flex items-center gap-3">
              <BookOpen className="text-violet-500" /> Word Bank
            </h1>
            <p className="text-gray-400">
              Manage the global dictionary for Wordle and other word games.
            </p>
          </div>

          {activeTab === "all" && (
            <Button 
              onClick={() => setActiveTab("add")} 
              className="gap-2 bg-violet-600 hover:bg-violet-700 text-white"
            >
              <Plus size={20} /> Add Word
            </Button>
          )}
        </div>

        {/* --- CONTENT AREA --- */}
        
        {/* 1. LIST VIEW */}
        {activeTab === "all" && (
          <AllWordsView
            words={words}
            isLoading={isLoading}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onEdit={handleEditClick}
            onDelete={setWordToDelete}
          />
        )}

        {/* 2. ADD / EDIT FORM */}
        {(activeTab === "add" || activeTab === "edit") && (
          <WordForm
            isEdit={activeTab === 'edit'}
            editingWord={editingWord}
            onCancel={handleFormCancel}
          />
        )}
      </div>

      {/* --- DELETE MODAL --- */}
      {!!wordToDelete && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="glass-card p-6 rounded-2xl border border-white/10 bg-[#1A1821] max-w-sm w-full text-center animate-scaleIn shadow-2xl">
            <div className="mx-auto w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mb-4 text-red-500">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Delete Word?</h3>
            <p className="text-gray-400 mb-6">
               Are you sure you want to delete <span className="text-white font-mono font-bold">"{wordToDelete.word}"</span>?
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setWordToDelete(null)}
                className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors font-medium border border-white/10"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={deleteWordMutation.isPending}
                className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-colors shadow-lg shadow-red-600/20 disabled:opacity-50"
              >
                {deleteWordMutation.isPending ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModWordBank;