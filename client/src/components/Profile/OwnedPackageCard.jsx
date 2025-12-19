// components/Profile/OwnedPackageCard.jsx
import React from 'react';

const OwnedPackageCard = ({ item, userAvatar }) => {
  return (
    <div className="glass-card p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all group relative overflow-hidden">
        {/* Just the preview section, scaled down slightly */}
        <div className="relative rounded-xl overflow-hidden aspect-video shadow-lg border border-white/20">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url(${item.background_photo})` }}
          >
            <div className="absolute inset-0 bg-black/40" /> 
          </div>

          <div className="relative z-10 h-full flex flex-col items-center justify-center p-4 scale-90">
            <div className="relative w-16 h-16 mb-2">
              <img 
                src={item.frame_photo} 
                alt="Frame" 
                 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] h-[135%] max-w-none object-contain pointer-events-none z-0"
                   
              />
              <img 
                src={userAvatar} 
                alt="Avatar" 
                className="w-full h-full rounded-full object-cover border-2 border-white/50 z-10 relative"
              />
            </div>

            <div className="text-center">
              <h4 
                className="text-md font-bold leading-tight truncate w-full"
                style={{ fontFamily: item.font_type, color: item.font_color, textShadow: '0px 2px 4px rgba(0,0,0,0.8)' }}
              >
                {item.name}
              </h4>
            </div>
          </div>
        </div>
         <div className="mt-3 text-center text-white font-display font-semibold">
            {item.name}
         </div>
    </div>
  );
};

export default OwnedPackageCard;