// constants/MOCK_REQUESTS.js

export const MOCK_REQUESTS = [
  {
    id: 1,
    user: "PlayerOne",
    title: "History Trivia Pack",
    date: "2023-10-25",
    status: "Pending", // Pending, Accepted, Rejected
    description: "A deep dive into 19th century European history. Hard mode enabled!",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=1000",
    rating: 4.5,
    plays: 120,
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PlayerOne",
    questions: [
      {
        id: "q1",
        text: "Who was the first Emperor of France?",
        image: "https://images.unsplash.com/photo-1550353127-b0da3aeaa0ca?auto=format&fit=crop&q=80&w=400",
        answer: "Napoleon Bonaparte"
      },
      {
        id: "q2",
        text: "In which year did the Titanic sink?",
        image: null, // No image for this question
        answer: "1912"
      },
      {
        id: "q3",
        text: "Describe the impact of the Industrial Revolution.",
        image: null,
        answer: null // Open-ended question, no specific answer provided
      }
    ]
  },
  {
    id: 2,
    user: "QuizWhiz",
    title: "Science 101",
    date: "2023-10-24",
    status: "Pending",
    description: "Basic physics and chemistry for beginners.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1000",
    rating: 4.8,
    plays: 340,
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=QuizWhiz",
    questions: [
      { id: "q1", text: "What is H2O?", image: null, answer: "Water" },
      { id: "q2", text: "What planet is known as the Red Planet?", image: null, answer: "Mars" }
    ]
  }
];