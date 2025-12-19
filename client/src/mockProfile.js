// api/mockProfile.js

export const mockProfileData = {
  user: {
    displayName: "CyberNinja_99",
    bio: "Exploring the digital frontier. Master of Wordle, seeker of coins.",
    email: "ninja@game-verse.com",
    // level: 42,
    coins: 12450,
    // The ID of the currently equipped package
    avatarUrl:"dsgdsfg",
    equippedPackageId: 1, 
    stats: {
      wordleScore: 8500,
      quizScore: 4200,
    }
  },

  achievements: [
    { id: 1, name: "Coin Collector", description: "Amass 5,000 coins in quiz packs", photo_url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop", achieved: true },
    { id: 2, name: "Wordle Wizard", description: "Get a score of 5000 in Wordle", photo_url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop", achieved: true },
    { id: 3, name: "Quiz Master", description: "Perfect score in 10 quiz packs", photo_url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop", achieved: false },
    { id: 4, name: "Social Star", description: "Add 20 friends", photo_url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop", achieved: false },
  ],

  // Matches the structure from the shop
  
  ownedPackages: [
    {
      id: 1, 
      name: "Cyber Neon",
      background_photo: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
      frame_photo: "https://cdn-icons-png.flaticon.com/512/4392/4392528.png",
      font_type: "'Courier New', monospace", 
      font_color: "#00ffea",
    },
    {
      id: 2, 
      name: "Forest Whisper",
      background_photo: "https://images.unsplash.com/photo-1448375240586-dfd8d395ea6c?q=80&w=2070&auto=format&fit=crop",
      frame_photo: "https://cdn-icons-png.flaticon.com/512/3594/3594273.png",
      font_type: "'Verdana', sans-serif", 
      font_color: "#90EE90",
    },
    {
      id: 3, 
      name: "Golden Royale",
      background_photo: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",
      frame_photo: "https://cdn-icons-png.flaticon.com/512/4207/4207238.png",
      font_type: "'Cinzel', serif", 
      font_color: "#FFD700",
    },
  ],

  createdGames: [
    { id: 101, name: "Space Jump", plays: 1200, status: "public" },
    { id: 102, name: "Impossible Quiz", plays: 45, status: "private", requestStatus: null },
  ]
};