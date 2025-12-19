import React, { useState, useMemo } from 'react';
import { 
    Plus, Search, Shield, ShieldAlert, Loader2, 
    Filter, Mail, User, Trash2, Eye 
} from 'lucide-react';
import { Button } from '../../components/ui/button';

import UserForm from '../../components/Admin/UserForm';
import DeleteConfirmModal from '../../components/Moderator/DeleteConfirmModal';

import { useUsers, useUserMutations } from '../../hooks/Admin/useUsers';

const AdUsers = () => {
    // viewState can be: 'list', 'add', 'view'
    const [viewState, setViewState] = useState('list'); 
    const [selectedUser, setSelectedUser] = useState(null);
    const [deleteId, setDeleteId] = useState(null);

    // --- SEARCH & FILTER ---
    const [searchTerm, setSearchTerm] = useState('');
    const [searchBy, setSearchBy] = useState('username'); 
    const [roleFilter, setRoleFilter] = useState('all'); 

    // --- DATA ---
    const { data: users, isLoading, setUsers } = useUsers();
    const mutations = useUserMutations(setUsers);

    // --- FILTER LOGIC ---
    const filteredUsers = useMemo(() => {
        if (!users) return [];
        return users.filter(user => {
            const roleMatch = roleFilter === 'all' || user.role === roleFilter;
            const term = searchTerm.toLowerCase();
            let searchMatch = true;
            if (term) {
                if (searchBy === 'username') searchMatch = user.username.toLowerCase().includes(term);
                if (searchBy === 'email') searchMatch = user.email.toLowerCase().includes(term);
            }
            return roleMatch && searchMatch;
        });
    }, [users, roleFilter, searchTerm, searchBy]);


    // --- HANDLERS ---
    const handleAddClick = () => {
        setSelectedUser(null);
        setViewState('add');
    };

    const handleViewClick = (user) => {
        setSelectedUser(user);
        setViewState('view');
    };

    const handleBackToList = () => {
        setViewState('list');
        setSelectedUser(null);
    };

    const handleDeleteClick = (id) => {
        setDeleteId(id);
    };

    const confirmDelete = async () => {
        if (deleteId) {
            await mutations.deleteUser(deleteId);
            setDeleteId(null);
        }
    };

    return (
        <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10 relative">
            <div className="max-w-7xl mx-auto">
                
                {/* HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-4xl font-display font-bold text-white mb-2">User Management</h1>
                        <p className="text-gray-400">Manage administrators and moderators permissions.</p>
                    </div>
                    
                    {viewState === 'list' && (
                        <Button onClick={handleAddClick} className="bg-violet-600 hover:bg-violet-700 text-white gap-2 shadow-lg shadow-violet-500/20">
                            <Plus size={20} /> Add New User
                        </Button>
                    )}
                </div>

                {/* MAIN CONTENT */}
                {viewState === 'list' ? (
                    <div className="animate-fadeIn">
                        
                        {/* CONTROLS */}
                        <div className="flex flex-col lg:flex-row gap-4 mb-6">
                            <div className="flex-1 flex gap-2">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                    <input 
                                        type="text" 
                                        placeholder={`Search by ${searchBy}...`}
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-violet-500 transition-all"
                                    />
                                </div>
                                <select 
                                    value={searchBy}
                                    onChange={(e) => setSearchBy(e.target.value)}
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-gray-300 focus:outline-none focus:border-violet-500 cursor-pointer"
                                >
                                    <option value="username">Username</option>
                                    <option value="email">Email</option>
                                </select>
                            </div>

                            <div className="w-full lg:w-48 relative">
                                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <select 
                                    value={roleFilter}
                                    onChange={(e) => setRoleFilter(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-gray-300 focus:outline-none focus:border-violet-500 cursor-pointer appearance-none"
                                >
                                    <option value="all">All Roles</option>
                                    <option value="admin">Admins Only</option>
                                    <option value="moderator">Moderators Only</option>
                                </select>
                            </div>
                        </div>

                        {/* TABLE */}
                        {isLoading ? (
                            <div className="flex justify-center items-center h-64">
                                <Loader2 className="w-10 h-10 text-violet-500 animate-spin" />
                            </div>
                        ) : (
                            <div className="glass-card rounded-xl border border-white/10 overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-white/5 text-xs uppercase font-bold text-gray-400 border-b border-white/5">
                                        <tr>
                                            <th className="p-4 pl-6">User Info</th>
                                            <th className="p-4">Role</th>
                                            <th className="p-4">Date Joined</th>
                                            <th className="p-4 text-right pr-6">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {filteredUsers.length === 0 ? (
                                            <tr>
                                                <td colSpan="4" className="p-12 text-center text-gray-500">
                                                    No users found matching your filters.
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredUsers.map((user) => (
                                                <tr key={user.id} className="hover:bg-white/5 transition-colors group">
                                                    
                                                    {/* User Info */}
                                                    <td className="p-4 pl-6">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center border border-white/10 text-violet-300">
                                                                <User size={18} />
                                                            </div>
                                                            <div>
                                                                <div className="text-white font-medium">{user.username}</div>
                                                                <div className="text-gray-500 text-sm flex items-center gap-1">
                                                                    <Mail size={12} /> {user.email}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    {/* Role */}
                                                    <td className="p-4">
                                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                                                            user.role === 'admin' 
                                                            ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                                                            : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                                                        }`}>
                                                            {user.role === 'admin' ? <ShieldAlert size={12}/> : <Shield size={12}/>}
                                                            {user.role}
                                                        </span>
                                                    </td>

                                                    {/* Date */}
                                                    <td className="p-4 text-gray-500 text-sm font-mono">
                                                        {user.joinedAt}
                                                    </td>

                                                    {/* Actions */}
                                                    <td className="p-4 pr-6 text-right">
                                                        <div className="flex justify-end gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button 
                                                                onClick={() => handleViewClick(user)}
                                                                className="p-2 rounded-lg hover:bg-violet-500/20 text-gray-400 hover:text-violet-300 transition-colors"
                                                                title="View Details"
                                                            >
                                                                {/* Changed Edit2 to Eye for View Mode */}
                                                                <Eye size={18} />
                                                            </button>
                                                            <button 
                                                                onClick={() => handleDeleteClick(user.id)}
                                                                className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
                                                                title="Remove User"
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
                    </div>
                ) : (
                    /* FORM / VIEW COMPONENT */
                    <UserForm 
                        onCancel={handleBackToList}
                        onSuccess={handleBackToList}
                        initialData={selectedUser}
                        mutationHooks={mutations}
                    />
                )}

                {/* DELETE MODAL */}
                <DeleteConfirmModal 
                    isOpen={!!deleteId} 
                    onClose={() => setDeleteId(null)}
                    onConfirm={confirmDelete}
                    title="Remove User access?"
                    description="This action will revoke all access for this user. This cannot be undone."
                />

            </div>
        </div>
    );
};

export default AdUsers;