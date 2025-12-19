
import { z } from "zod";

export const wordBankSchema = z.object({
  word: z.string()
    .min(3, { message: "Word must be at least 3 characters long." }) // > 2
    .regex(/^[A-Za-z]+$/, { message: "Invalid format. Letters only, no spaces." })
    .transform((val) => val.trim().toUpperCase()),
}).strict();