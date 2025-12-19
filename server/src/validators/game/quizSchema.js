import { z } from "zod";

export const QuizCategories = [
  "General",
  "Technology",
  "Science",
  "History",
  "Geography",
  "Sports",
  "Movies",
  "Music",
  "Gaming"
];

export const quizPackSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 chars"),
  description: z.string().min(10, "Description must be at least 10 chars"),
  // Category is now required
  category: z.enum(QuizCategories, {
    errorMap: () => ({ message: "Please select a valid category" })
  }),
  image: z.string().url("Cover image is required").optional().or(z.literal('')),
  
  questionsList: z.array(z.object({
    text: z.string().min(1, "Question text required"),
    answer: z.string().min(1, "Answer required")
  }).strict()).min(1, "At least one question is required")
}).strict();