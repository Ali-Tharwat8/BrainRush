// import React, { useState } from 'react';
// import { Edit2, Save, X } from 'lucide-react';
// import {Button} from '../../components/ui/button';
// import ChangePasswordModal from '../../components/ChangePasswordModal'; // <--- NEW IMPORT (adjust path)

// const ModSettings = () => {
//     // Mock user data
//     const [user, setUser] = useState({
//         displayName: "Admin User",
//         username: "mod_admin",
//         email: "admin@gameverse.com",
//         role: "Senior Moderator"
//     });

//     const [isEditingName, setIsEditingName] = useState(false);
//     const [tempDisplayName, setTempDisplayName] = useState(user.displayName);
//     const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

//     const handleSaveDisplayName = () => {
//         if (tempDisplayName.trim() === "") {
//             alert("Display name cannot be empty.");
//             return;
//         }
//         // In a real app: Call API to update the display name here.
//         setUser(prev => ({ ...prev, displayName: tempDisplayName }));
//         setIsEditingName(false);
//         console.log("Display Name Updated to:", tempDisplayName);
//     };

//     const handleCancelEdit = () => {
//         setTempDisplayName(user.displayName);
//         setIsEditingName(false);
//     };

//     return (
//         <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
//             <div className="max-w-2xl mx-auto">
//                 <h1 className="text-4xl font-display font-bold text-white mb-8">Moderator Profile</h1>
                
//                 <div className="glass-card p-8 rounded-2xl border border-white/10 bg-white/5 space-y-6">
                    
//                     {/* Profile Header */}
//                     <div className="flex items-center gap-6 mb-6">
//                         <div className="w-20 h-20 rounded-full bg-violet-600 flex items-center justify-center text-3xl font-bold text-white">
//                             {user.displayName.charAt(0)}
//                         </div>
//                         <div>
//                             <h2 className="text-xl font-bold text-white">{user.displayName}</h2>
//                             <p className="text-gray-400">{user.role}</p>
//                         </div>
//                     </div>

//                     {/* Display Name Field (Editable) */}
//                     <div>
//                         <label className="block text-sm text-gray-400 mb-2">Display Name</label>
//                         <div className="flex gap-3">
//                             <input 
//                                 type="text" 
//                                 value={tempDisplayName} 
//                                 onChange={(e) => setTempDisplayName(e.target.value)}
//                                 className={`w-full bg-black/20 border rounded-lg p-3 text-white outline-none transition-colors ${isEditingName ? 'border-violet-500' : 'border-white/10 opacity-70'}`}
//                                 readOnly={!isEditingName}
//                             />
//                             {isEditingName ? (
//                                 <>
//                                     <Button variant="violet" onClick={handleSaveDisplayName} className="flex items-center gap-1">
//                                         <Save size={18} /> Save
//                                     </Button>
//                                     <button onClick={handleCancelEdit} className="p-3 rounded-lg border border-white/10 text-white hover:bg-white/10 transition-colors">
//                                         <X size={18} />
//                                     </button>
//                                 </>
//                             ) : (
//                                 <button 
//                                     onClick={() => setIsEditingName(true)} 
//                                     className="p-3 rounded-lg border border-white/10 text-violet-400 hover:bg-violet-500/10 transition-colors"
//                                     title="Edit Display Name"
//                                 >
//                                     <Edit2 size={18} />
//                                 </button>
//                             )}
//                         </div>
//                     </div>

//                     {/* Username Field (Disabled) */}
//                     <div>
//                         <label className="block text-sm text-gray-400 mb-2">Username</label>
//                         <input type="text" defaultValue={user.username} className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white outline-none opacity-50 cursor-not-allowed" readOnly />
//                     </div>

//                     {/* Email Field (Disabled) */}
//                     <div>
//                         <label className="block text-sm text-gray-400 mb-2">Email</label>
//                         <input type="email" defaultValue={user.email} className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white outline-none opacity-50 cursor-not-allowed" readOnly />
//                     </div>

//                     {/* Security Actions */}
//                     <div className="pt-6 border-t border-white/10">
//                         <Button
//                            variant="secondary"
//                            onClick={() => setIsPasswordModalOpen(true)}
//                            className="
//                               w-full mb-4 
//                               bg-white/5 
//                               border border-white/10 
//                               text-white 
//                               rounded-xl 
//                               py-3 
//                               hover:bg-white/10 
//                               hover:border-violet-500 
//                               transition-all
//                            "
//                         >
//                            Change Password
//                         </Button>
//                     </div>
//                 </div>
//             </div>

//             {/* Password Modal */}
//             <ChangePasswordModal 
//                 isOpen={isPasswordModalOpen}
//                 onClose={() => setIsPasswordModalOpen(false)}
//             />
//         </div>
//     );
// };

// export default ModSettings;





import React, { useState, useEffect } from 'react';
import { Edit2, Save, X, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import ChangePasswordModal from '../../components/Moderator/ChangePasswordModal'; 
import { useModSettings } from '../../hooks/moderator/useModSettings'; 

const ModSettings = () => {
    // 1. USE THE HOOK (Now connected to real backend)
    const { profile, isLoading, updateNameMutation } = useModSettings();

    const [isEditingName, setIsEditingName] = useState(false);
    const [tempDisplayName, setTempDisplayName] = useState("");
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

    // 2. Sync state when real data arrives from Backend
    useEffect(() => {
        if (profile?.displayName) {
            setTempDisplayName(profile.displayName);
        }
    }, [profile]);

    const handleSaveDisplayName = () => {
        if (!tempDisplayName.trim()) return;
        
        // Call Mutation
        updateNameMutation.mutate(tempDisplayName, {
            onSuccess: () => {
                setIsEditingName(false);
                // Optional: You can add a toast notification here if not handled in the hook
            }
        });
    };

    const handleCancelEdit = () => {
        // Revert to database value
        setTempDisplayName(profile?.displayName || "");
        setIsEditingName(false);
    };

    // 3. Loading State
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0E0C15] text-white">
                <Loader2 className="w-8 h-8 animate-spin text-violet-500" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0E0C15] p-6 lg:p-10">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-4xl font-display font-bold text-white mb-8">Moderator Profile</h1>
                
                <div className="glass-card p-8 rounded-2xl border border-white/10 bg-white/5 space-y-6">
                    
                    {/* Profile Header */}
                    <div className="flex items-center gap-6 mb-6">
                        <div className="w-20 h-20 rounded-full bg-violet-600 flex items-center justify-center text-3xl font-bold text-white uppercase">
                            {/* Safe check for first letter */}
                            {profile?.displayName?.charAt(0) || profile?.username?.charAt(0) || "M"}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">
                                {profile?.displayName || "Moderator"}
                            </h2>
                            <p className="text-gray-400 capitalize">{profile?.role?.toLowerCase() || "Moderator"}</p>
                        </div>
                    </div>

                    {/* Display Name Field (Editable) */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Display Name</label>
                        <div className="flex gap-3">
                            <input 
                                type="text" 
                                value={tempDisplayName} 
                                onChange={(e) => setTempDisplayName(e.target.value)}
                                className={`w-full bg-black/20 border rounded-lg p-3 text-white outline-none transition-colors 
                                    ${isEditingName 
                                        ? 'border-violet-500 bg-black/40' 
                                        : 'border-white/10 opacity-70 cursor-default'
                                    }`}
                                readOnly={!isEditingName}
                            />
                            
                            {isEditingName ? (
                                <>
                                    <Button 
                                        onClick={handleSaveDisplayName} 
                                        disabled={updateNameMutation.isPending}
                                        className="flex items-center gap-1 bg-violet-600 hover:bg-violet-700 text-white min-w-[100px]"
                                    >
                                        {updateNameMutation.isPending ? <Loader2 size={18} className="animate-spin"/> : <Save size={18} />} 
                                        Save
                                    </Button>
                                    <button 
                                        onClick={handleCancelEdit} 
                                        className="p-3 rounded-lg border border-white/10 text-white hover:bg-white/10 transition-colors"
                                    >
                                        <X size={18} />
                                    </button>
                                </>
                            ) : (
                                <button 
                                    onClick={() => setIsEditingName(true)} 
                                    className="p-3 rounded-lg border border-white/10 text-violet-400 hover:bg-violet-500/10 transition-colors"
                                    title="Edit Display Name"
                                >
                                    <Edit2 size={18} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Read-Only Fields (From DB) */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Username</label>
                        <input 
                            type="text" 
                            value={profile?.username || ""} 
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white outline-none opacity-50 cursor-not-allowed" 
                            readOnly 
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Email</label>
                        <input 
                            type="email" 
                            value={profile?.email || ""} 
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white outline-none opacity-50 cursor-not-allowed" 
                            readOnly 
                        />
                    </div>

                    {/* Change Password Button */}
                    <div className="pt-6 border-t border-white/10">
                        <Button
                           variant="secondary"
                           onClick={() => setIsPasswordModalOpen(true)}
                           className="w-full mb-4 bg-white/5 border border-white/10 text-white rounded-xl py-3 hover:bg-white/10 hover:border-violet-500 transition-all"
                        >
                           Change Password
                        </Button>
                    </div>
                </div>
            </div>

            {/* Password Modal */}
            <ChangePasswordModal 
                isOpen={isPasswordModalOpen}
                onClose={() => setIsPasswordModalOpen(false)}
            />
        </div>
    );
};

export default ModSettings;