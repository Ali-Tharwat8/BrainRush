
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Loader2, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from '../ui/button';

// 1. Import your custom hook
import { useModSettings } from '../../hooks/moderator/useModSettings'; 

// 2. Import your Zod schema 
import { changePasswordSchema } from '../../validations/modSettingsSchema'; 



const ChangePasswordModal = ({ isOpen, onClose }) => {
  // 3. Get the mutation from your hook
  const { changePasswordMutation } = useModSettings();

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError, 
    formState: { errors }
  } = useForm({
    resolver: zodResolver(changePasswordSchema),
  });

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  const onSubmit = (data) => {
    // 4. Call your mutation
    changePasswordMutation.mutate(
      {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        confirmNewPassword: data.confirmNewPassword 
      },
      {
        onSuccess: () => {
          onClose();
          reset();
        },
        onError: (error) => {
           // Display backend error message under the main form or specific field
           setError("root", { 
             type: "manual", 
             message: error.response?.data?.message || "Failed to update password"
           });
        }
      }
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#181622] border border-white/10 rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-violet-500" />
            Change Password
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Global Error Message */}
        {errors.root && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {errors.root.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Current Password */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Current Password</label>
            <div className="relative">
              <input
                type={showCurrent ? "text" : "password"}
                {...register('currentPassword')}
                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 pr-10 text-white outline-none focus:border-violet-500 transition-colors"
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-white"
              >
                {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.currentPassword && <p className="text-red-400 text-xs mt-1">{errors.currentPassword.message}</p>}
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">New Password</label>
            <div className="relative">
              <input
                type={showNew ? "text" : "password"}
                {...register('newPassword')}
                className="w-full bg-black/20 border border-white/10 rounded-lg p-3 pr-10 text-white outline-none focus:border-violet-500 transition-colors"
                placeholder="Minimum 6 characters"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-white"
              >
                {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.newPassword && <p className="text-red-400 text-xs mt-1">{errors.newPassword.message}</p>}
          </div>

          {/* Confirm New Password */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Confirm New Password</label>
            <input
              type="password"
              {...register('confirmNewPassword')} 
              className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-violet-500 transition-colors"
              placeholder="Retype new password"
            />
            {errors.confirmNewPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmNewPassword.message}</p>}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="flex-1 bg-white/5 hover:bg-white/10 text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={changePasswordMutation.isPending} 
              className="flex-1 bg-violet-600 hover:bg-violet-700 text-white"
            >
              {changePasswordMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Update Password
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChangePasswordModal;