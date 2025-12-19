


import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; 
import { Trophy, Gamepad2, Award, Package, ArrowLeft, Loader2, Coins } from 'lucide-react';

// Reuse your components
import AchievementsTab from '../components/Profile/AchievementsTab';
import AccessoriesTab from '../components/Profile/AccessoriesTab';
import CreatedGamesTab from '../components/Profile/CreatedGamesTab';
import StatBox from '../components/Profile/StatBox'; 

import { useQuery } from "@tanstack/react-query";
import api from "../lib/axios";

// --- HELPER ---
const getImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http') || url.startsWith('data:image')) return url; 
  return `http://localhost:5000${url.startsWith('/') ? '' : '/'}${url}`;
};

const PublicProfilePage = () => {
  const { userId } = useParams(); 
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('achievements'); 

  // --- 1. FETCH PUBLIC PROFILE ---
  const { data, isLoading, isError } = useQuery({
    queryKey: ["public-profile", userId],
    queryFn: async () => {
      const response = await api.get(`/profile/${userId}`); 
      return response.data.data; 
    },
    enabled: !!userId,
    retry: 1
  });

  // --- 2. LOADING / ERROR ---
  if (isLoading) {
    return (
        <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center text-violet-400 gap-2 font-mono">
            <Loader2 className="animate-spin" /> Loading Profile...
        </div>
    );
  }
  
  if (isError || !data) {
    return (
        <div className="min-h-screen bg-[#0E0C15] flex flex-col items-center justify-center text-red-400">
            <p className="text-xl font-bold mb-2">Player not found</p>
            <button onClick={() => navigate(-1)} className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-white">
                Go Back
            </button>
        </div>
    );
  }

  // --- 3. REDIRECT IF MINE ---
  // If the backend says "isMine: true", go to the editable private profile
  if (data.isMine) {
      navigate('/profile', { replace: true });
      return null;
  }

  // --- 4. PREPARE DATA ---
  const userData = data.profile;
  const currentStyle = userData.equippedAccessory ? {
      frame_photo: getImageUrl(userData.equippedAccessory.frame_photo || userData.equippedAccessory.framePhoto),
      background_photo: getImageUrl(userData.equippedAccessory.background_photo || userData.equippedAccessory.backgroundPhoto),
      font_type: userData.equippedAccessory.font_type || userData.equippedAccessory.fontType,
      font_color: userData.equippedAccessory.font_color || userData.equippedAccessory.fontColor
  } : { frame_photo: null, background_photo: "", font_type: "sans-serif", font_color: "#ffffff" };

  const tabs = [
    { 
      id: 'achievements', 
      label: 'Achievements', 
      icon: Award, 
      content: <AchievementsTab achievements={data.achievements || []} /> 
    },
    { 
      id: 'accessories', 
      label: 'Collection', 
      icon: Package, 
      content: <AccessoriesTab 
                  packages={data.ownedPackages || []} 
                  currentStyleId={null} 
                  onEquip={() => {}} 
                  userAvatar={getImageUrl(userData.avatarUrl)} 
               /> 
    },
    { 
      id: 'games', 
      label: 'Created Games', 
      icon: Gamepad2, 
      content: (
        <CreatedGamesTab 
          games={data.createdGames || []} 
          isOwner={false} 
          gameRequests={{}} 
          onHandleRequest={() => {}} 
        /> 
      )
    },
  ];

  return (
    <div className="min-h-screen bg-[#0E0C15] overflow-hidden relative">
      
      {/* Background Layer */}
      <div 
        className="absolute top-0 left-0 w-full h-[50vh] bg-cover bg-center z-0 transition-opacity duration-500" 
        style={{ backgroundImage: currentStyle.background_photo ? `url(${currentStyle.background_photo})` : 'none' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#0E0C15]/80 to-[#0E0C15]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 pt-24 pb-12 flex flex-col items-center">
        
        {/* Back Button */}
        <button 
            onClick={() => navigate(-1)} 
            className="absolute top-24 left-4 lg:left-0 flex items-center px-4 py-2 rounded-xl bg-black/40 text-gray-400 hover:text-white hover:bg-black/60 transition-all z-50 backdrop-blur-sm"
        >
            <ArrowLeft className="w-5 h-5 mr-2" /> Back
        </button>

        {/* Profile Header */}
        <div className="flex flex-col items-center text-center max-w-2xl w-full mb-8 animate-fadeInUp">
            
            {/* Avatar & Frame (Fixed Z-Index) */}
            <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
                {/* Frame: Z-20 (Top) */}
                {currentStyle.frame_photo && (
                    <img 
                        src={currentStyle.frame_photo} 
                        alt="Frame"  
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] h-[135%] max-w-none object-contain pointer-events-none z-0"
                    />
                )}
                {/* Avatar: Z-10 (Bottom) */}
                <img 
                    src={getImageUrl(userData.avatarUrl)} 
                    alt={userData.displayName} 
                    className={`w-full h-full rounded-full object-cover shadow-2xl relative z-10 bg-[#0E0C15] ${!currentStyle.frame_photo && 'border-4 border-white/10'}`} 
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";
                    }}
                />
            </div>

            {/* Name & Bio */}
            <h1 
                className="text-4xl font-bold mb-2 drop-shadow-lg" 
                style={{ fontFamily: currentStyle.font_type, color: currentStyle.font_color }}
            >
                {userData.displayName}
            </h1>
            <p className="text-gray-400 max-w-md text-sm leading-relaxed">
                {userData.bio || "No bio available."}
            </p>
        </div>

        {/* Stats Grid (Added this section) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 w-full max-w-3xl">
            <StatBox icon={Award} label="Wordle Score" value={userData.hungScore?.toLocaleString() || 0} colorClass="text-green-400" />
            <StatBox icon={Trophy} label="Quiz Points" value={userData.questionScore?.toLocaleString() || 0} colorClass="text-blue-400" />
            <StatBox icon={Coins} label="Coins" value={userData.coins?.toLocaleString() || 0} colorClass="text-yellow-400" />
        </div>

        {/* Tabs & Content */}
        <div className="flex flex-wrap justify-center gap-4 mb-8 w-full max-w-3xl border-b border-white/10 pb-4">
            {tabs.map(tab => (
                <button 
                    key={tab.id} 
                    onClick={() => setActiveTab(tab.id)} 
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 
                        ${activeTab === tab.id 
                            ? 'bg-violet-600/20 text-white border border-violet-500/30' 
                            : 'text-gray-500 hover:text-white hover:bg-white/5'
                        }`}
                >
                    <tab.icon className="w-4 h-4" /> {tab.label}
                </button>
            ))}
        </div>
        
        <div className="w-full max-w-4xl min-h-[300px]">
            {tabs.find(t => t.id === activeTab)?.content}
        </div>

      </div>
    </div>
  );
};

export default PublicProfilePage;