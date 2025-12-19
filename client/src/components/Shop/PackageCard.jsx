import React from "react";
import { Coins, Check, Lock } from "lucide-react";
import Button from "../Button"; 

const PackageCard = ({ item, userCoins, onBuy, isProcessing }) => {
  const canAfford = userCoins >= item.price;
  
  return (
    <div className={`glass-card p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 ${!canAfford && !item.isOwned ? 'opacity-80' : 'hover:bg-white/10'}`}>
      <div className="flex flex-col md:flex-row gap-6 items-center">
        
        {/* --- LEFT SIDE: Info & Actions --- */}
        <div className="flex-1 w-full text-center md:text-left space-y-4">
          <div>
            <h3 className="text-2xl font-display font-bold text-white mb-1">
              {item.name}
            </h3>
            <p className="text-gray-400 text-sm">Profile Bundle</p>
          </div>

          <div className={`flex items-center justify-center md:justify-start gap-2 text-xl font-bold ${canAfford || item.isOwned ? 'text-yellow-400' : 'text-red-400'}`}>
            <Coins className={`w-6 h-6 ${canAfford || item.isOwned ? 'fill-yellow-400/20' : 'text-red-400'}`} />
            <span>{item.price.toLocaleString()}</span>
          </div>

          <div className="pt-2">
            {item.isOwned ? (
              // 1. STATE: OWNED
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500/20 text-green-400 border border-green-500/30 font-semibold cursor-default select-none">
                <Check className="w-5 h-5" />
                <span>Owned</span>
              </div>
            ) : (
              // 2. STATE: NOT OWNED (Check Affordability)
              <Button 
                variant={canAfford ? "violet" : "secondary"} // Violet if can afford, generic secondary if not
                className={`w-full md:w-auto min-w-[160px] transition-all ${
                  !canAfford 
                    ? "opacity-50 cursor-not-allowed bg-red-500/10 text-red-300 border-red-500/20 hover:text-red-300" 
                    : ""
                }`}
                disabled={!canAfford || isProcessing}
                onClick={() => onBuy(item.id)}
              >
                {isProcessing ? (
                  <span className="animate-pulse">Processing...</span>
                ) : !canAfford ? (
                  <span className="flex items-center gap-2">
                    <Lock className="w-4 h-4" /> Need Coins
                  </span>
                ) : (
                  "Purchase Bundle"
                )}
              </Button>
            )}
          </div>
        </div>

        {/* --- RIGHT SIDE: Live Preview --- */}
        <div className="w-full md:w-1/2 lg:w-5/12">
          <div className="relative rounded-xl overflow-hidden aspect-video shadow-2xl border border-white/20 group">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${item.background_photo})` }}
            >
              <div className="absolute inset-0 bg-black/40" /> 
            </div>

            <div className="relative z-10 h-full flex flex-col items-center justify-center p-4">
              <div className="relative w-20 h-20 mb-3">
                <img 
                  src={item.frame_photo} 
                  alt="Frame" 
                 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] h-[135%] max-w-none object-contain pointer-events-none z-0"
                  
                />
                <img 
                  src="https://i.pravatar.cc/150?img=60" 
                  alt="Avatar" 
                  className="w-full h-full rounded-full object-cover border-2 border-white/50 z-10 relative"
                />
              </div>

              <div className="text-center">
                <h4 
                  className="text-lg font-bold leading-tight"
                  style={{ fontFamily: item.font_type, color: item.font_color, textShadow: '0px 2px 4px rgba(0,0,0,0.8)' }}
                >
                  {item.name} User
                </h4>
                <p className="text-white/70 text-xs mt-1">Level 50</p>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default PackageCard;