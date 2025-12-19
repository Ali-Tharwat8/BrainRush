

import React from 'react';
import { Globe } from 'lucide-react';
import GameStatusArea from './GameStatusArea';

const CreatedGamesTab = ({ games, gameRequests, onHandleRequest, isOwner = false }) => (
  <div className="space-y-4 animate-fadeInUp w-full">
    {games.map(game => {
      // Handle potential naming differences
      const gameTitle = game.title || game.name || "Untitled Game";
      
      return (
        <div 
          key={game.id} 
          className="glass-card p-5 rounded-xl border border-white/10 bg-white/5 flex justify-between items-center hover:bg-white/10 transition-colors"
        >
          {/* Left Side Info */}
          <div className="min-w-0 pr-4">
            <h3 className="font-display font-bold text-lg text-white truncate">{gameTitle}</h3>
            <p className="text-sm text-gray-400">{(game.plays || 0).toLocaleString()} plays</p>
          </div>
          
          {/* Right Side: Logic Switch */}
          <div className="flex-shrink-0">
            {isOwner ? (
              <GameStatusArea 
                game={game} 
                gameRequests={gameRequests} 
                onHandleRequest={onHandleRequest} 
              />
            ) : (
              // CASE B: FRIEND / PUBLIC VIEW
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-400 text-xs font-bold border border-green-500/20 uppercase tracking-wider">
                <Globe size={14} /> PUBLIC
              </span>
            )}
          </div>
        </div>
      );
    })}
    
    {games.length === 0 && (
      <div className="text-center py-10 text-gray-500">
        No games created yet.
      </div>
    )}
  </div>
);

export default CreatedGamesTab;






