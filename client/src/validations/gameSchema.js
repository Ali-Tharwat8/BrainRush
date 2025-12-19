

import { z } from "zod";
const questionSchema = z.object({
  text: z.string().min(1, "Question text is required"),

  answer: z.string().min(1, "Correct answer is required")
});

export const createGameSchema = z.object({
  title: z.string().min(1, "Title is required"), 
  description: z.string().optional(),
  questions: z.array(questionSchema).min(1, "Add at least one question"),
   image: z.string().min(1, "Cover is required")
});