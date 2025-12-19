import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Gamepad2, 
  Coins, 
  Award, 
  Package, 
  Settings, 
  X,
  History 
} from 'lucide-react';

// Imports
import StatBox from '../components/Profile/StatBox';
import AchievementsTab from '../components/Profile/AchievementsTab';
import AccessoriesTab from '../components/Profile/AccessoriesTab';
import CreatedGamesTab from '../components/Profile/CreatedGamesTab';
import InfoTab from '../components/Profile/InfoTab';
import HistoryTab from '@/components/Profile/history/HistoryTab'; 

// API & Hooks
import { useProfile } from "../hooks/profile/useProfile"; 
import { useRequestForm } from "../hooks/game/useRequestForm"; 

// --- HELPER: Fix Image URLs ---
const getImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('blob:') || url.startsWith('http') || url.startsWith('data:image')) return url; 
  
  const BASE_URL = "http://localhost:5000"; 
  return `${BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
};

const ProfilePage = () => {
  // --- UI State ---
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState(null);

  // --- Data State ---
  const { data: apiData, isLoading, isError, error } = useProfile();
  
  // --- Form & Action State ---
  const { handleRequest, processingId } = useRequestForm();

  // --- Local Data State ---
  const [userData, setUserData] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [ownedPackages, setOwnedPackages] = useState([]);
  const [createdGames, setCreatedGames] = useState([]);
  const [currentStyle, setCurrentStyle] = useState(null);

  // --- SYNC DATA ---
  useEffect(() => {
    if (apiData) {
      setUserData(apiData.profile);
      setAchievements(apiData.achievements || []);
      setOwnedPackages(apiData.ownedPackages || []);
      setCreatedGames(apiData.createdGames || []);

      const backendAccessory = apiData.profile.equippedAccessory;

      if (backendAccessory) {
        setCurrentStyle({
          
            id: backendAccessory.id, 
            name: backendAccessory.name,
            price: backendAccessory.price,
            frame_photo: getImageUrl(backendAccessory.frame_photo || backendAccessory.framePhoto),
            background_photo: getImageUrl(backendAccessory.background_photo || backendAccessory.backgroundPhoto),
            font_type: backendAccessory.font_type || backendAccessory.fontType,              
            font_color: backendAccessory.font_color || backendAccessory.fontColor              
        });
      } else {
        setCurrentStyle({
            id: 'default',
            frame_photo: null, 
            background_photo: "", 
            font_type: "sans-serif",
            font_color: "#ffffff"
        });
      }
    }
  }, [apiData]);

  // --- HANDLERS ---

  const handleTabClick = (tabName) => {
    if (activeTab === tabName) {
      setIsExpanded(true);
      setActiveTab(null);
    } else {
      setIsExpanded(false);
      setActiveTab(tabName);
    }
  };

  const handleEquipPackage = (pkg) => {
    if (pkg) {
       
        setCurrentStyle(pkg);
    } else {
        setCurrentStyle({
            id: 'default',
            frame_photo: null, 
            background_photo: "", 
            font_type: "sans-serif",
            font_color: "#ffffff"
        });
    }
  };

  const handleUpdateUser = (newDetails) => {
      setUserData(prev => ({
       ...prev, 
       ...newDetails,
       avatarUrl: newDetails.avatarUrl || prev.avatarUrl 
      }));
  };

  // --- LOADING STATE ---
  if (isLoading || !userData || !currentStyle) {
      return (
        <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center text-violet-400 font-mono animate-pulse">
            Loading...
        </div>
      );
  }

  // --- ERROR STATE ---
  if (isError) return <div className="min-h-screen bg-[#0E0C15] flex items-center justify-center text-red-500">Error: {error?.message}</div>;

  // --- TABS CONFIGURATION ---
  const tabs = [
    { 
        id: 'achievements', 
        label: 'Achievements', 
        icon: Award, 
        content: <AchievementsTab achievements={achievements} /> 
    },
    { 
        id: 'accessories', 
        label: 'Accessories', 
        icon: Package, 
        content: <AccessoriesTab 
                      packages={ownedPackages} 
                      currentStyleId={currentStyle?.id} 
                      onEquip={handleEquipPackage} 
                      userAvatar={getImageUrl(userData.avatarUrl)} 
                  /> 
    },

    {
      id: "history",
      label: "History",
      icon: History,
      content: <HistoryTab />, 
    },
  
    { 
        id: 'games', 
        label: 'Created Games', 
        icon: Gamepad2, 
        content: (
          <CreatedGamesTab 
            games={createdGames} 
            isOwner={true} 
            onHandleRequest={handleRequest} 
            gameRequests={processingId ? { [processingId]: 'pending' } : {}}
          /> 
        )
    },
    { 
        id: 'info', 
        label: 'Info', 
        icon: Settings, 
        content: <InfoTab user={userData} onUpdateUser={handleUpdateUser} /> 
    },
  ];

  // --- RENDER HELPERS ---
  const standardTransition = "transition-all duration-300 ease-out";
  const FALLBACK_AVATAR = "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg";
  const processedAvatarUrl = getImageUrl(userData.avatarUrl);

  return (
    <div className="min-h-screen bg-[#0E0C15] overflow-hidden relative">

      {/* Background Image Layer */}
      <div
        className={`absolute top-0 left-0 w-full bg-cover bg-center z-0 ${standardTransition}`}
        style={{
          backgroundImage: currentStyle.background_photo ? `url(${currentStyle.background_photo})` : 'none',
          height: isExpanded ? '55vh' : '0vh',
          opacity: isExpanded ? 1 : 0
        }}
      >
        <div className={`absolute inset-0 bg-gradient-to-b from-black/20 via-[#0E0C15]/70 to-[#0E0C15] ${standardTransition}`} />
      </div>

      {/* Main Content */}
      <div className={`relative z-10 container mx-auto px-4 pt-24 pb-12 flex ${isExpanded ? 'flex-col items-center' : 'flex-col lg:flex-row items-start gap-12'} ${standardTransition}`}>

        {/* Header / Left Column */}
        <div className={`flex flex-col flex-shrink-0 ${isExpanded ? 'items-center text-center w-full max-w-2xl' : 'items-center lg:items-start text-center lg:text-left w-full lg:w-1/3'} ${standardTransition}`}>

          {/* Avatar & Frame */}
          <div className={`relative mb-6 flex items-center justify-center ${isExpanded ? 'w-40 h-40 mt-8' : 'w-32 h-32'} ${standardTransition}`}>
            
            {/* 1. FRAME LAYER (Z-Index 20) */}
            {currentStyle.frame_photo && (
                <img
                    src={currentStyle.frame_photo}
                    alt="Frame"
                    loading="eager"
            
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] h-[135%] max-w-none object-contain pointer-events-none z-0"
                    onError={(e) => e.target.style.display = 'none'} 
                />
            )}
            
            {/* 2. AVATAR LAYER (Z-Index 10) */}
            <img
              src={processedAvatarUrl || FALLBACK_AVATAR}
              alt="Avatar"
              loading="eager"
              className={`w-full h-full rounded-full object-cover shadow-2xl relative z-10 bg-[#0E0C15] 
                ${currentStyle.frame_photo ? '' : 'border-4 border-white/10'} 
              `}
              onError={(e) => { 
                e.target.onerror = null; 
                e.target.src = FALLBACK_AVATAR; 
              }} 
            />
            

          </div>

          {/* User Name & Bio */}
          <div className="mb-8 relative w-full">
            <h1
              className={`font-display font-bold truncate ${isExpanded ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-4xl'} ${standardTransition}`}
              style={{
                fontFamily: currentStyle.font_type || 'sans-serif',
                color: currentStyle.font_color || '#FFF',
                textShadow: isExpanded ? '0 4px 15px rgba(0,0,0,0.5)' : 'none'
              }}
            >
              {userData.displayName}
            </h1>
            <p className={`text-gray-400 mt-3 leading-relaxed mx-auto ${isExpanded ? 'text-base max-w-md' : 'text-sm max-w-xs lg:mx-0'} ${standardTransition}`}>
              {userData.bio}
            </p>
          </div>

          {/* Stats Grid */}
          <div className={`grid gap-4 mb-8 w-full ${isExpanded ? 'grid-cols-1 sm:grid-cols-3 ' : 'grid-cols-1'} ${standardTransition}`}>
            <StatBox icon={Award} label="Wordle Score" value={userData.stats?.wordleScore?.toLocaleString() || 0} colorClass="text-green-400" />
            <StatBox icon={Trophy} label="Quiz Points" value={userData.stats?.quizScore?.toLocaleString() || 0} colorClass="text-blue-400" />
            <StatBox icon={Coins} label="Coins" value={userData.coins?.toLocaleString() || 0} colorClass="text-yellow-400" />
          </div>

          {/* Tabs Navigation */}
          <div className={`flex gap-3 w-full ${isExpanded ? 'flex-wrap justify-center' : 'flex-col'} ${standardTransition}`}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`group relative flex items-center gap-3 px-5 py-4 rounded-xl font-display font-semibold tracking-wider transition-all duration-300 overflow-hidden
                    ${isActive
                      ? 'bg-violet-600 text-white shadow-[0_0_25px_rgba(139,92,246,0.4)] border border-violet-500 scale-105'
                      : isExpanded
                        ? 'glass-card text-gray-400 hover:text-white border border-white/10 hover:bg-white/10'
                        : 'text-gray-400 hover:text-white hover:bg-white/5 text-left border border-transparent hover:border-white/5'
                    }
                    ${!isExpanded ? 'w-full' : ''}
                  `}
                >
                  <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-violet-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

        </div>

        {/* Right Column / Tab Content */}
        <div
          className={`flex-1 w-full ${standardTransition} ${isExpanded ? 'opacity-0 translate-y-20 pointer-events-none absolute' : 'opacity-100 translate-y-0 relative'}`}
          style={{ transitionDelay: isExpanded ? '0ms' : '150ms' }}
        >
          <div className="mb-8 pb-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="text-3xl font-display font-bold text-white flex items-center gap-3">
              {activeTab && React.createElement(tabs.find(t => t.id === activeTab).icon, { className: "w-8 h-8 text-violet-500" })}
              <span>{activeTab && tabs.find(t => t.id === activeTab).label}</span>
            </h2>
            <button onClick={() => handleTabClick(activeTab)} className="p-2 rounded-full hover:bg-white/10 text-gray-500 hover:text-white transition-colors">
                <X className="w-6 h-6" />
            </button>
          </div>

          <div className="min-h-[400px]">
            {activeTab && tabs.find(t => t.id === activeTab).content}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp {
            animation: fadeInUp 0.4s ease-out forwards;
        }
        /* Added custom scrollbar style from Page 2 */
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(139, 92, 246, 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(139, 92, 246, 0.5);
        }
      `}</style>
    </div>
  );
};

export default ProfilePage;