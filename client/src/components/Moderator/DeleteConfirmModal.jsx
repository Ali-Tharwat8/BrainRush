import React from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { Loader2 } from 'lucide-react';

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, isDeleting }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with blur */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={!isDeleting ? onClose : undefined}
      />

      {/* Modal Content */}
      <div className="relative glass-card w-full max-w-md p-6 rounded-2xl border border-red-500/20 bg-[#0E0C15]/90 shadow-2xl animate-fadeInUp">
        
        {/* Icon */}
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>

          <h3 className="text-2xl font-bold text-white mb-2">Delete Achievement?</h3>
          <p className="text-gray-400 mb-8 text-sm leading-relaxed">
            Are you sure you want to delete this achievement? <br/>
            This action cannot be undone and will remove it from all players.
          </p>

          {/* Buttons */}
          <div className="flex gap-3 w-full">
            <button
              onClick={onClose}
              disabled={isDeleting}
              className="flex-1 py-3 px-4 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors font-medium disabled:opacity-50"
            >
              Cancel
            </button>
            
            <button
              onClick={onConfirm}
              disabled={isDeleting}
              className="flex-1 py-3 px-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-400 hover:bg-red-500/20 transition-all font-medium flex items-center justify-center gap-2 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] disabled:opacity-50"
            >
              {isDeleting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Deleting...</>
              ) : (
                <><Trash2 className="w-4 h-4" /> Delete</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;