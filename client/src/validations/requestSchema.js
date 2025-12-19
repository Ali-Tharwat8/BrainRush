import { z } from "zod";

export const requestSchema = z.object({

  quizPackId: z.string().uuid("Invalid Game ID"), 
});