import { useState, useMemo } from 'react';
import { MOCK_OFFICIAL_QUIZZES, MOCK_PUBLIC_QUIZZES } from '../../mockQuizzes';

export const useQuizManagement = () => {
  // State
  const [officialQuizzes, setOfficialQuizzes] = useState(MOCK_OFFICIAL_QUIZZES);
  const [publicQuizzes, setPublicQuizzes] = useState(MOCK_PUBLIC_QUIZZES);
  const [searchQuery, setSearchQuery] = useState('');
  
  // View Management
  const [currentView, setCurrentView] = useState('list'); 
  const [activeTab, setActiveTab] = useState('official'); 
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [quizToDelete, setQuizToDelete] = useState(null);

  // Search Logic (Unchanged)
  const filteredData = useMemo(() => {
    const data = activeTab === 'official' ? officialQuizzes : publicQuizzes;
    if (!searchQuery) return data;
    
    return data.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (item.author && item.author.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [activeTab, officialQuizzes, publicQuizzes, searchQuery]);

  // Actions
  const handleViewDetails = (quiz) => {
    setSelectedQuiz(quiz);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = (quiz) => {
    setSelectedQuiz(quiz);
    setCurrentView('edit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreate = () => {
    setSelectedQuiz(null);
    setCurrentView('create');
  };

  // --- UPDATED SAVE HANDLER ---
  const handleSaveQuiz = (quizData) => {
    // quizData now contains: { id, title, category, description, image, questionsList, questions (count), status }

    if (currentView === 'edit') {
        // Update existing logic
        const updateList = activeTab === 'official' ? setOfficialQuizzes : setPublicQuizzes;
        updateList(prev => prev.map(q => q.id === quizData.id ? { ...q, ...quizData } : q));
    } else {
        // Create new logic
        const newQuiz = { 
            ...quizData, 
            id: Date.now(), // Generate ID
            plays: 0, 
            createdAt: new Date().toISOString()
        };
        const updateList = activeTab === 'official' ? setOfficialQuizzes : setPublicQuizzes;
        updateList(prev => [newQuiz, ...prev]);
    }
    setCurrentView('list');
  };

  const confirmDelete = (quiz) => {
    setQuizToDelete(quiz);
    setIsDeleteModalOpen(true);
  };

  const executeDelete = () => {
    if (!quizToDelete) return;
    
    if (activeTab === 'official') {
      setOfficialQuizzes(prev => prev.filter(q => q.id !== quizToDelete.id));
    } else {
      setPublicQuizzes(prev => prev.filter(q => q.id !== quizToDelete.id));
    }
    setIsDeleteModalOpen(false);
    setQuizToDelete(null);
  };

  const handleDecision = (id, decision) => {
    setPublicQuizzes(prev => prev.map(q => 
        q.id === id ? { ...q, status: decision === 'Accepted' ? 'Approved' : 'Rejected' } : q
    ));
    if (selectedQuiz && selectedQuiz.id === id) {
        setSelectedQuiz(prev => ({ ...prev, status: decision === 'Accepted' ? 'Approved' : 'Rejected' }));
    }
  };

  return {
    filteredData,
    activeTab,
    currentView,
    selectedQuiz,
    searchQuery,
    isDeleteModalOpen,
    setActiveTab,
    setSearchQuery,
    setIsDeleteModalOpen,
    setCurrentView,
    handleViewDetails,
    handleEdit,
    handleCreate,
    handleSaveQuiz,
    confirmDelete,
    executeDelete,
    handleDecision
  };
};