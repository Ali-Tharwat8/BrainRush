import { z } from "zod";

export const updateAchievementSchema = z.object({
  name: z.string().min(1, "Name cannot be empty").optional(),
  description: z.string().optional(),
  // Must be one of your Enums: 'HungMan' or 'Quiz'
  gameType: z.enum(['HungMan', 'Quiz']).optional(), 
  // Score must be a positive integer
  score: z.number().int().min(0).optional(),
  photoUrl: z.string().url("Must be a valid URL").optional(),
}).strict();




export const createAchievementSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional().default("No description"),
  gameType: z.enum(['HungMan', 'Quiz'], { 
    errorMap: () => ({ message: "GameType must be 'HungMan' or 'Quiz'" }) 
  }),
  score: z.number().int().min(0, "Score must be a positive number"),
  photoUrl: z.string().url("Must be a valid Image URL"),
}).strict();