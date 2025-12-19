// constants/mockDashboardData.js

// Helper to subtract time from now to create realistic "time ago" scenarios
const getPastDate = (hoursAgo) => {
  const date = new Date();
  date.setHours(date.getHours() - hoursAgo);
  return date.toISOString();
};

export const MOCK_DASHBOARD_DATA = {
  amounts: {
    pendingRequestsNum: 12,
    shopPackagesNum: 45,
    achievementsNum: 128,
    totalWordsNum: 14203,
  },
  recentRequests: [
    {
      id: 1, // Matches the ID in the Request page
      gameTitle: "History Trivia Pack",
      createdBy: "PlayerOne",
      createdAt: getPastDate(2), // 2 hours ago
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PlayerOne",
    },
    {
      id: 2,
      gameTitle: "Science 101",
      createdBy: "QuizWhiz",
      createdAt: getPastDate(48), // 2 days ago
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=QuizWhiz",
    },
    {
      id: 3,
      gameTitle: "Music Legends",
      createdBy: "MelodyMaker",
      createdAt: getPastDate(24 * 7), // 1 week ago
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Melody",
    },
    {
      id: 4,
      gameTitle: "Geography Hard Mode",
      createdBy: "MapMaster",
      createdAt: getPastDate(24 * 35), // 1 month ago
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Map",
    }
  ],
};