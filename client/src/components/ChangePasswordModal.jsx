import React, { useState } from 'react';
import { X, Lock, Check } from 'lucide-react';
import {Button} from './ui/button';
import { useEffect } from "react";

const ChangePasswordModal = ({ isOpen, onClose }) => {
    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    
    
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    
    // Eye visibility states
    const [showPassword, setShowPassword] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false,
    });

    useEffect(() => {
        setPasswords({
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
        });
        setShowPassword({
            currentPassword: false,
            newPassword: false,
            confirmPassword: false,
        });
        setSuccessMessage('');
        setIsSubmitting(false);
        setErrors({})
    }, [isOpen]);  
    
    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPasswords(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: '' }));
        setSuccessMessage('');
    };

    const validateForm = () => {
        let newErrors = {};

        if (!passwords.currentPassword)
            newErrors.currentPassword = 'Current password is required.';

        if (passwords.newPassword.length < 8)
            newErrors.newPassword = 'Password must be at least 8 characters.';
        else if (passwords.newPassword === passwords.currentPassword)
            newErrors.newPassword = 'New password cannot be the same as the current one.';

        if (passwords.newPassword !== passwords.confirmPassword)
            newErrors.confirmPassword = 'Passwords do not match.';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        setSuccessMessage('');

        console.log("Submitting password change request:", {
            newPassword: passwords.newPassword,
        });

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));

            setSuccessMessage('Password changed successfully! Redirecting...');
            setPasswords({
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
            });

            setTimeout(() => {
                onClose();
                setSuccessMessage('');
            }, 2000);

        } catch (error) {
            setErrors({ general: 'Error changing password. Please check your current password.' });
            setSuccessMessage('');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Styling
    const inputClass = (name) =>
        `w-full bg-black/20 border rounded-lg p-3 text-white outline-none 
        focus:border-violet-500 transition-colors pr-12
        ${errors[name] ? 'border-red-500' : 'border-white/10'}`;

    // Animated Magical Eye Button
    const PasswordEye = ({ field }) => (
        <button
            type="button"
            onClick={() =>
                setShowPassword(prev => ({ ...prev, [field]: !prev[field] }))
            }
            className={`
                absolute right-3 top-1/2 -translate-y-1/2
                text-gray-400 hover:text-violet-400
                transition-all duration-300
                ${showPassword[field] ? 'scale-110 rotate-12' : 'scale-100'}
            `}
        >
            {showPassword[field] ? (
                // Open magical playful eye
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path 
                        d="M12 5C7 5 2.73 8.11 1 12c1.73 3.89 6 7 11 7s9.27-3.11 11-7c-.69-1.55-1.72-2.96-3-4.11" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round"
                    />
                    <circle cx="12" cy="12" r="3" fill="currentColor" />
                </svg>
            ) : (
                // Winking eye (closed)
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path 
                        d="M3 12s3-5 9-5 9 5 9 5" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                    />
                    <path 
                        d="M9 15s1 2 3 2 3-2 3-2" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                    />
                </svg>
            )}
        </button>
    );

    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="glass-card p-8 rounded-2xl border border-white/10 bg-[#1A1821] max-w-md w-full animate-fadeInUp">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Lock size={20} /> Change Password
                    </h2>
                    <button 
                        onClick={onClose} 
                        className="text-gray-500 hover:text-white transition-colors" 
                        disabled={isSubmitting}
                    >
                        <X size={24}/>
                    </button>
                </div>
                
                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Success Message */}
                    {successMessage && (
                        <div className="p-3 bg-green-500/20 text-green-400 rounded-lg flex items-center gap-2">
                            <Check size={18} /> {successMessage}
                        </div>
                    )}

                    {/* General Error */}
                    {errors.general && (
                        <div className="p-3 bg-red-500/20 text-red-400 rounded-lg">
                            {errors.general}
                        </div>
                    )}

                    {/* Current Password */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Current Password</label>
                        <div className="relative">
                            <input
                                type={showPassword.currentPassword ? "text" : "password"}
                                name="currentPassword"
                                value={passwords.currentPassword}
                                onChange={handleChange}
                                className={inputClass('currentPassword')}
                            />
                            <PasswordEye field="currentPassword" />
                        </div>
                        {errors.currentPassword && (
                            <p className="text-red-400 text-xs mt-1">{errors.currentPassword}</p>
                        )}
                    </div>

                    {/* New Password */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">New Password (Min 8 characters)</label>
                        <div className="relative">
                            <input
                                type={showPassword.newPassword ? "text" : "password"}
                                name="newPassword"
                                value={passwords.newPassword}
                                onChange={handleChange}
                                className={inputClass('newPassword')}
                            />
                            <PasswordEye field="newPassword" />
                        </div>
                        {errors.newPassword && (
                            <p className="text-red-400 text-xs mt-1">{errors.newPassword}</p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Confirm New Password</label>
                        <div className="relative">
                            <input
                                type={showPassword.confirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                value={passwords.confirmPassword}
                                onChange={handleChange}
                                className={inputClass('confirmPassword')}
                            />
                            <PasswordEye field="confirmPassword" />
                        </div>
                        {errors.confirmPassword && (
                            <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>
                        )}
                    </div>

                    {/* Submit */}
                    <div className="pt-4">
                        <Button 
                            type="submit" 
                            variant="violet" 
                            className="w-full gap-2" 
                            disabled={isSubmitting || !!successMessage}
                        >
                            {isSubmitting ? 'Saving...' : 'Confirm Change'}
                        </Button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default ChangePasswordModal;
