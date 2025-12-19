// src/data/mockData.js

export const MOCK_OFFICIAL_QUIZZES = [
  { 
    id: 1, 
    title: "Weekly General Knowledge", 
    category: "General", 
    createdAt: "2023-10-15T10:00:00Z", 
    questions: 2, 
    plays: 1200, 
    status: "Active",
    description: "The standard weekly trivia pack for all players.",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80&w=1000",
    questionsList: [
      { id: 'q1', text: "What is the capital of France?", answer: "Paris", image: null },
      { id: 'q2', text: "Describe the process of Photosynthesis.", answer: "", image: "https://images.unsplash.com/photo-1544365558-35aa4afcf11f?auto=format&fit=crop&q=80&w=400" }
    ]
  },
  { 
    id: 2, 
    title: "Halloween Special", 
    category: "Events", 
    createdAt: "2023-10-01T14:30:00Z", 
    questions: 1, 
    plays: 450, 
    status: "Inactive",
    description: "Spooky questions for the spooky season.",
    image: "https://images.unsplash.com/photo-1508361001413-7a9dca21d08a?auto=format&fit=crop&q=80&w=1000",
    questionsList: [
      { id: 'q3', text: "Which pumpkin is the scariest?", answer: "", image: null }
    ]
  },
];

export const MOCK_PUBLIC_QUIZZES = [
  { 
    id: 101, 
    title: "Hardcore Math", 
    author: "MathGenius", 
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MathGenius",
    category: "Science", 
    createdAt: "2023-11-05T09:15:00Z", 
    questions: 1, 
    plays: 50,
    rating: 4.8,
    status: "Pending Review",
    description: "Only for the bravest calculators.",
    image: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&q=80&w=1000",
    questionsList: [
       { id: 'pq1', text: "What is the square root of 144?", answer: "12", image: null }
    ]
  }
];