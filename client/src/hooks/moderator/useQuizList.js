

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../lib/axios'; 
import { useQuizMutations } from './useModeratorQuizMutation';
import { toast } from 'sonner';

export const useQuizList = () => {
  const [activeTab, setActiveTab] = useState('official'); 
  const [currentView, setCurrentView] = useState('list'); 
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [quizToDelete, setQuizToDelete] = useState(null);

  // Initialize Mutations
  const { deleteMutation, reviewMutation } = useQuizMutations(() => {
     setIsDeleteModalOpen(false);
     setQuizToDelete(null);
     // If we deleted the item we were looking at, go back to list
     if (currentView === 'detail') setCurrentView('list'); 
  });

  // Fetch Data
  const { data: quizzes = [], isLoading } = useQuery({
    queryKey: ['mod-quizzes', activeTab],
    queryFn: async () => {
      const response = await api.get(`/moderatorQuiz?type=${activeTab}`);
      return response.data;
    },
    staleTime: 0, // Ensure fresh data on every tab switch
  });

  // Filter
  const filteredData = quizzes.filter(q => 
    q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (q.author && q.author.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // --- ACTIONS ---

  const handleCreate = () => {
    setSelectedQuiz(null);
    setCurrentView('create');
  };

  const handleEdit = async (quizSummary) => {
    try {
        const res = await api.get(`/moderatorQuiz/${quizSummary.id}`);
        setSelectedQuiz(res.data);
        setCurrentView('edit');
    } catch(e) { toast.error("Error loading quiz for edit"); }
  };

  // FIXED: View Details Logic
  const handleViewDetails = async (quizSummary) => {
    try {
        // 1. Fetch
        const res = await api.get(`/moderatorQuiz/${quizSummary.id}`);
        // 2. Set Data
        setSelectedQuiz(res.data);
        // 3. Switch View
        setCurrentView('detail');
    } catch(e) { 
        console.error(e);
        toast.error("Error loading details"); 
    }
  };

  const confirmDelete = (quiz) => {
    setQuizToDelete(quiz);
    setIsDeleteModalOpen(true);
  };

  const executeDelete = () => {
    if (quizToDelete) deleteMutation.mutate(quizToDelete.id);
  };

  const handleDecision = (id, decision) => {
    reviewMutation.mutate({ id, decision });
    if (selectedQuiz) {
        // Optimistic Update
        setSelectedQuiz(prev => ({ ...prev, status: decision === 'Accepted' ? 'Approved' : 'Rejected' }));
    }
  };

  return {
    filteredData, isLoading: isLoading || deleteMutation.isPending,
    activeTab, currentView, selectedQuiz, searchQuery, isDeleteModalOpen,
    setActiveTab, setSearchQuery, setIsDeleteModalOpen, setCurrentView,
    handleCreate, handleEdit, handleViewDetails, confirmDelete, executeDelete, handleDecision
  };
};