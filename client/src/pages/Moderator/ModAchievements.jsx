










import React, { useState, useEffect } from 'react';
import { useLocation } from "react-router-dom";
import { Plus, Trophy, Edit2, Trash2, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';

// Components
import AchievementForm from '../../components/Moderator/AchievementForm'; 
import DeleteConfirmModal from '../../components/Moderator/DeleteConfirmModal'; 

// Hooks
import { useAchievements } from '../../hooks/moderator/useAchievements';
import { useAchievementMutations } from '../../hooks/moderator/useAchievementMutations'; 

const ModAchievements = () => {
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('all');
    
    // State for Actions
    const [editingId, setEditingId] = useState(null);
    const [deleteId, setDeleteId] = useState(null); // <--- Track which ID to delete

    // --- HOOKS ---
    const { 
        data: achievements = [], 
        isLoading, 
        isError, 
        error 
    } = useAchievements();

    const { deleteAchievementMutation } = useAchievementMutations();

    // --- EFFECTS ---
    useEffect(() => {
        if (location.state?.openAddForm) {
            setActiveTab("add");
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);

    useEffect(() => {
        if (activeTab === "add" || activeTab === "edit") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [activeTab]);


    // --- HANDLERS ---

    const handleEditClick = (id) => {
        setEditingId(id);
        setActiveTab('edit');
    };

    const handleFormCancel = () => {
        setEditingId(null);
        setActiveTab('all');
    };

    // 1. User Clicks Trash Icon -> Open Modal
    const handleDeleteClick = (id) => {
        setDeleteId(id);
    };

    // 2. User Clicks "Delete" inside Modal -> Run Mutation
    const confirmDelete = () => {
        if (deleteId) {
            deleteAchievementMutation.mutate(deleteId, {
                onSuccess: () => {
                    setDeleteId(null); // Close modal on success
                }
            });
        }
    };

    const isEditMode = activeTab === 'edit';
    const isAddMode = activeTab === 'add';

    return (
        <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10 relative">
            <div className="max-w-7xl mx-auto">
                
                {/* HEADER */}
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-display font-bold text-white">Achievements</h1>
                    {activeTab === 'all' && (
                        <Button variant="default" onClick={() => setActiveTab('add')} className="gap-2 bg-violet-600 hover:bg-violet-700 text-white">
                            <Plus size={20} /> Add New
                        </Button>
                    )}
                </div>

                {/* LOADING STATE */}
                {isLoading && (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="w-10 h-10 text-violet-500 animate-spin" />
                    </div>
                )}

                {/* ERROR STATE */}
                {isError && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3">
                        <AlertCircle size={20} />
                        <p>{error?.response?.data?.message || "Failed to load achievements"}</p>
                    </div>
                )}

                {/* TABLE VIEW */}
                {!isLoading && !isError && activeTab === 'all' && (
                    <div className="glass-card rounded-xl border border-white/10 overflow-hidden animate-fadeInUp">
                        <table className="w-full text-left text-gray-400">
                            <thead className="bg-white/5 text-xs uppercase font-bold text-gray-300">
                                <tr>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Description</th>
                                    <th className="p-4">Game Type</th>
                                    <th className="p-4">Score</th>
                                    <th className="p-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {achievements.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-gray-500">
                                            No achievements found. Create one to get started!
                                        </td>
                                    </tr>
                                ) : (
                                    achievements.map((achievement) => (
                                        <tr key={achievement.id} className="hover:bg-white/5 transition-colors">
                                            {/* Name & Icon */}
                                            <td className="p-4 text-white font-bold">
                                                <div className="flex items-center gap-2">
                                                    {achievement.photoUrl ? (
                                                        <img src={achievement.photoUrl} alt="" className="w-8 h-8 rounded-full object-cover border border-white/10" />
                                                    ) : (
                                                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                                                            <Trophy size={16} className="text-yellow-500" />
                                                        </div>
                                                    )}
                                                    {achievement.name}
                                                </div>
                                            </td>
                                            {/* Description */}
                                            <td className="p-4 max-w-xs truncate text-gray-400">
                                                {achievement.description}
                                            </td>
                                            {/* Game Type */}
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded text-xs uppercase font-bold ${
                                                    achievement.gameType === 'Quiz' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                                                }`}>
                                                    {achievement.gameType}
                                                </span>
                                            </td>
                                            {/* Score */}
                                            <td className="p-4 text-violet-400 font-mono font-bold">
                                                {achievement.score}
                                            </td>
                                            {/* Actions */}
                                            <td className="p-4 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button 
                                                        onClick={() => handleEditClick(achievement.id)}
                                                        className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-violet-400 transition-colors"
                                                    >
                                                        <Edit2 size={18} />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDeleteClick(achievement.id)}
                                                        className="p-2 hover:bg-red-500/20 rounded-lg text-gray-400 hover:text-red-400 transition-colors"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
                
                {/* FORM VIEW */}
                {(isAddMode || isEditMode) && (
                    <AchievementForm 
                        onCancel={handleFormCancel} 
                        isEdit={isEditMode} 
                        initialData={editingId ? achievements.find(a => a.id === editingId) : null}
                    />
                )}

                {/* DELETE CONFIRMATION MODAL */}
                <DeleteConfirmModal 
                    isOpen={!!deleteId} 
                    onClose={() => setDeleteId(null)}
                    onConfirm={confirmDelete}
                    isDeleting={deleteAchievementMutation.isPending}
                />
            </div>
        </div>
    );
};

export default ModAchievements;