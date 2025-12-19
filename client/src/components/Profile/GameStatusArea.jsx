// src/components/Profile/GameStatusArea.jsx

import React, { useState } from 'react';
import { Lock, Globe, Clock } from 'lucide-react';

const GameStatusArea = ({ game, gameRequests, onHandleRequest }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  
  const currentStatus = gameRequests[game.id] || game.requestStatus;
  
  const handleMagicRequest = () => {
    if (game.status !== 'private' || currentStatus === 'pending') return;

    //  Start the visual transition immediately
    setIsAnimating(true);
    
    //  Update the parent state after the animation finishes
    setTimeout(() => {
      onHandleRequest(game.id);
      setIsAnimating(false);
    }, 1000); // 1000ms delay matches the CSS animation duration
  };

  if (game.status === 'public') {
    return (
      <span className="flex items-center gap-1 text-xs uppercase font-bold text-green-400 border border-green-400/30 px-3 py-1 rounded-full bg-green-400/10">
        <Globe className="w-3 h-3" /> Public
      </span>
    );
  }

  // Private Status Area
  return (
    <div className="flex flex-col items-end gap-2 min-w-[150px] relative">
      <span className="flex items-center gap-1 text-xs uppercase font-bold text-gray-400 border border-gray-400/30 px-3 py-1 rounded-full bg-gray-400/10 transition-opacity duration-500">
        <Lock className="w-3 h-3" /> Private
      </span>

      {currentStatus === 'pending' ? (
        // Final Pending State
        <div className="flex items-center gap-2 text-yellow-400 text-sm font-semibold px-3 py-2 bg-yellow-400/10 rounded-lg border border-yellow-400/20 shadow-md transition-all duration-700">
          <Clock className="w-4 h-4 animate-spin-slow" /> Pending Acceptance
        </div>
      ) : (
        // Initial Request Button
        <button 
          onClick={handleMagicRequest} 
          disabled={isAnimating}
          className={`
            relative z-10 
            text-violet-400 text-sm font-bold px-3 py-2 rounded-lg 
            transition-all duration-300 overflow-hidden
            hover:bg-violet-600/20 hover:text-white
            ${isAnimating 
              ? 'magic-transform bg-violet-600/50 text-white shadow-[0_0_20px_rgba(139,92,246,0.8)] scale-110' 
              : ''}
          `}
        >
          {isAnimating ? (
            <span className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4 animate-spin"/> Transforming...
            </span>
          ) : (
            "Request Public"
          )}
        </button>
      )}
      
      {/* --- The Magic Glow Effect --- */}
      {isAnimating && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="magic-burst-ring absolute inset-0 rounded-lg animate-magic-burst-ring" />
        </div>
      )}
    </div>
  );
};

export default GameStatusArea;