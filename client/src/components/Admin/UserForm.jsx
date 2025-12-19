
import React, { useState } from 'react';
import { X, Save, Eye, EyeOff, Shield, ShieldAlert, Check, Lock, KeyRound } from 'lucide-react';
import { Button } from '../ui/button';

const UserForm = ({ onCancel, onSuccess, initialData, mutationHooks }) => {
    // If initialData exists, we are in VIEW mode.
    const isViewMode = !!initialData;
    const [loading, setLoading] = useState(false);
    
    // --- FORM STATE ---
    const [formData, setFormData] = useState({
        username: initialData?.username || '',
        email: initialData?.email || '',
        role: initialData?.role || 'moderator',
    });

    // Default password for display purposes
    const DEFAULT_PASS = "ModAdm123";

    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    // --- VALIDATION (Only Username/Email/Role) ---
    const validate = () => {
        let tempErrors = {};
        if (!formData.username.trim()) tempErrors.username = "Username is required";
        else if (formData.username.length < 3) tempErrors.username = "Username must be at least 3 chars";

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) tempErrors.email = "Email is required";
        else if (!emailRegex.test(formData.email)) tempErrors.email = "Invalid email format";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    // --- SUBMIT ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isViewMode) return;
        if (!validate()) return;

        setLoading(true);
        try {
            await mutationHooks.addUser({
                username: formData.username,
                email: formData.email,
                role: formData.role
            });
            onSuccess();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // --- RENDER HELPERS ---

    const renderPasswordSection = () => {
        // CASE 1: VIEW MODE
        if (isViewMode) {
            const isInitial = initialData.isInitialPassword;
            return (
                <div className="relative">
                    <input 
                        type={isInitial && showPassword ? "text" : "password"}
                        value={isInitial ? DEFAULT_PASS : "**************"} 
                        disabled
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white disabled:opacity-70 disabled:cursor-not-allowed pr-28" 
                    />
                    <div className="absolute right-3 top-3.5 flex items-center gap-2">
                        {isInitial ? (
                            <button 
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                            </button>
                        ) : (
                            <span className="text-xs font-bold text-amber-500 flex items-center gap-1 bg-amber-500/10 px-2 py-1 rounded">
                                <Lock size={12} /> CHANGED
                            </span>
                        )}
                    </div>
                </div>
            );
        }

        // CASE 2: ADD MODE (Default Fixed Password)
        return (
            <div>
                <div className="relative">
                    <input 
                        type={showPassword ? "text" : "password"}
                        value={DEFAULT_PASS}
                        disabled
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-gray-400 font-mono disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                    <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3.5 text-gray-400 hover:text-white"
                    >
                        {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                    </button>
                </div>
                <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                    <KeyRound size={12} />
                    Default password. User can change this after login.
                </p>
            </div>
        );
    };

    return (
        <div className="glass-card p-8 rounded-xl border border-white/10 animate-fadeInUp max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    {isViewMode ? <Shield className="text-violet-400"/> : <ShieldAlert className="text-violet-400"/>}
                    {isViewMode ? 'User Details' : 'Add New User'}
                </h2>
                <button onClick={onCancel} className="text-gray-400 hover:text-white transition-colors">
                    <X size={24} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Username & Role */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold text-gray-500">Username</label>
                        <input 
                            type="text"
                            value={formData.username}
                            onChange={(e) => setFormData({...formData, username: e.target.value})}
                            disabled={isViewMode}
                            className={`w-full bg-white/5 border ${errors.username ? 'border-red-500' : 'border-white/10'} rounded-lg p-3 text-white focus:outline-none focus:border-violet-500 disabled:opacity-50 disabled:cursor-not-allowed`}
                        />
                        {errors.username && <p className="text-red-400 text-xs">{errors.username}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold text-gray-500">Role</label>
                        <div className={`flex gap-4 pt-1 ${isViewMode ? 'opacity-70 pointer-events-none' : ''}`}>
                            {['moderator', 'admin'].map((role) => (
                                <label key={role} className={`flex-1 cursor-pointer border rounded-lg p-3 flex items-center justify-center gap-2 ${
                                    formData.role === role 
                                    ? 'bg-violet-600/20 border-violet-500 text-white' 
                                    : 'border-white/10 text-gray-400'
                                }`}>
                                    <input 
                                        type="radio" 
                                        name="role" 
                                        value={role}
                                        checked={formData.role === role}
                                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                                        className="hidden" 
                                        disabled={isViewMode}
                                    />
                                    <span className="capitalize font-bold">{role}</span>
                                    {formData.role === role && <Check size={16} className="text-violet-400" />}
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                    <label className="text-xs uppercase font-bold text-gray-500">Email Address</label>
                    <input 
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        disabled={isViewMode}
                        className={`w-full bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-lg p-3 text-white focus:outline-none focus:border-violet-500 disabled:opacity-50 disabled:cursor-not-allowed`}
                    />
                    {errors.email && <p className="text-red-400 text-xs">{errors.email}</p>}
                </div>

                <div className="w-full h-px bg-white/10 my-4"></div>

                {/* Password Section */}
                <div className="space-y-4">
                    <label className="text-xs uppercase font-bold text-gray-500">Password</label>
                    {renderPasswordSection()}
                </div>

                {/* Footer Buttons */}
                <div className="flex justify-end gap-3 mt-8">
                    <Button type="button" variant="ghost" onClick={onCancel} className="text-gray-400 hover:text-white hover:bg-white/10">
                        {isViewMode ? 'Close' : 'Cancel'}
                    </Button>
                    
                    {!isViewMode && (
                        <Button type="submit" disabled={loading} className="bg-violet-600 hover:bg-violet-700 text-white min-w-[120px]">
                            {loading ? 'Creating...' : (
                                <span className="flex items-center gap-2">
                                    <Save size={18} /> Create User
                                </span>
                            )}
                        </Button>
                    )}
                </div>

            </form>
        </div>
    );
};

export default UserForm;