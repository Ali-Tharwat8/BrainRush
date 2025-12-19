import { z } from "zod";

export const profileSchema = z.object({
  displayName: z
    .string()
    .min(3, "Display Name must be at least 3 characters")
    .max(20, "Display Name must be under 20 characters")
    .optional(), // Optional because user might not change it
  bio: z
    .string()
    .max(150, "Bio cannot exceed 150 characters")
    .optional(),
  avatarUrl: z
    .string()
    .optional(),
});