

import React from 'react';
import { Award, Coins, Brain, Scroll, Users } from 'lucide-react';

const AchievementsTab = ({ achievements }) => {
  // Map string types to actual Icons
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 animate-fadeInUp w-full">
      {achievements.map(ach => (
        <div key={ach.id} className={`glass-card p-6 rounded-xl border ${ach.achieved ? 'border-yellow-500/30 bg-yellow-500/10' : 'border-white/5 bg-white/5 opacity-50 grayscale'} flex flex-col items-center text-center transition-all hover:scale-105`}>
          <div className={`mb-3 ${ach.achieved ? 'text-yellow-400 animate-pulse-slow drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]' : 'text-gray-500'}`}>
              <img 
                src={ach.photo_url} 
                alt="Frame" 
                className="rounded-xl"
              />          
          </div>
          <h3 className={`font-bold text-sm sm:text-base ${ach.achieved ? 'text-yellow-100' : 'text-gray-400'}`}>{ach.name}</h3>
          <p className="text-xs text-gray-500 mt-1">{ach.description}</p>
        </div>
      ))}
    </div>
  );
};

export default AchievementsTab;