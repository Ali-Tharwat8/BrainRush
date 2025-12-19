


import React, { useEffect } from 'react';
import { Layers, Plus, ShieldCheck, Globe, AlertTriangle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useLocation } from "react-router-dom";

// Hooks
import { useQuizList } from '../../hooks/moderator/useQuizList';

// Components
import QuizListView from '../../components/Moderator/QuizListView';
import QuizForm from '../../components/Moderator/QuizForm';
import QuizDetailView from '../../components/Moderator/QuizDetailView';

const ModQuizzes = () => {
  const location = useLocation();
  
  const {
    filteredData, activeTab, currentView, selectedQuiz, searchQuery, isDeleteModalOpen,
    setActiveTab, setSearchQuery, setIsDeleteModalOpen, setCurrentView,
    handleViewDetails, handleEdit, handleCreate, confirmDelete, executeDelete, handleDecision
  } = useQuizList();

  useEffect(() => {
    if (location.state?.openAddForm) {
        handleCreate();
        window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10 relative">
       <div className="max-w-7xl mx-auto">
          {currentView === 'list' && (
            <>
              <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                 <div>
                    <h1 className="text-4xl font-display font-bold text-white mb-2 flex items-center gap-3">
                        <Layers className="text-violet-500" /> Quiz Management
                    </h1>
                    <p className="text-gray-400">Manage official packs and review user submissions.</p>
                 </div>
                 <Button variant="default" onClick={handleCreate} className="gap-2 bg-violet-600 hover:bg-violet-700 text-white">
                    <Plus size={20} /> Create Official Pack
                 </Button>
              </div>

              <div className="flex gap-6 border-b border-white/10 mb-8">
                 <button onClick={() => setActiveTab('official')} className={`pb-4 px-2 font-bold flex items-center gap-2 transition-colors relative ${activeTab === 'official' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
                      <ShieldCheck size={18}/> Official Packs
                      {activeTab === 'official' && <div className="absolute bottom-[-1px] left-0 w-full h-1 bg-violet-500 rounded-t-full shadow-[0_0_10px_rgba(139,92,246,0.5)]" />}
                 </button>
                 <button onClick={() => setActiveTab('public')} className={`pb-4 px-2 font-bold flex items-center gap-2 transition-colors relative ${activeTab === 'public' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
                      <Globe size={18}/> Public Submissions
                      {activeTab === 'public' && <div className="absolute bottom-[-1px] left-0 w-full h-1 bg-violet-500 rounded-t-full shadow-[0_0_10px_rgba(139,92,246,0.5)]" />}
                 </button>
              </div>
            </>
          )}

          {currentView === 'list' && (
              <QuizListView 
                type={activeTab} 
                data={filteredData} 
                searchValue={searchQuery}
                onSearch={setSearchQuery}
                onView={handleViewDetails}
                onEdit={handleEdit}
                onDelete={confirmDelete}
              />
          )}

          {/* NO onSave passed here. The form handles it. */}
          {currentView === 'create' && (
              <QuizForm onClose={() => setCurrentView('list')} />
          )}

          {currentView === 'edit' && selectedQuiz && (
              <QuizForm initialData={selectedQuiz} onClose={() => setCurrentView('list')} />
          )}

          {currentView === 'detail' && selectedQuiz && (
              <QuizDetailView quiz={selectedQuiz} type={activeTab} onBack={() => setCurrentView('list')} onDecision={handleDecision} />
          )}
       </div>

       {isDeleteModalOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-[#1a1625] border border-white/10 p-6 rounded-2xl max-w-sm w-full">
                <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-4">
                        <AlertTriangle size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Delete Quiz Pack?</h3>
                    <p className="text-gray-400 mb-6">Are you sure? This cannot be undone.</p>
                    <div className="flex gap-3 w-full">
                        <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5">Cancel</button>
                        <button onClick={executeDelete} className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium">Yes, Delete</button>
                    </div>
                </div>
            </div>
         </div>
       )}
    </div>
  );
};

export default ModQuizzes;