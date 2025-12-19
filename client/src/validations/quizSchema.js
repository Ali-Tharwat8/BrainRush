

import { z } from "zod";

export const QuizCategories = [
  "General", "Technology", "Science", "History", 
  "Geography", "Sports", "Movies", "Music", "Gaming"
];

// Matches the payload: { title, description, category, image, questionsList }
export const quizPackSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 chars"),
  description: z.string().min(10, "Description must be at least 10 chars"),
  
  category: z.enum(QuizCategories).optional(), 
 
  image: z.string().min(1, "Cover is required"),
  
  
  questionsList: z.array(z.object({
    text: z.string().min(1, "Question text required"),
    answer: z.string().min(1, "Answer required")
  })).min(1, "At least one question is required")
});