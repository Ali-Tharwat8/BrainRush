import { z } from "zod";

// 1. Schema for Updating Display Name
export const updateProfileSchema = z.object({
  displayName: z.string()
    .min(3, "Display name must be at least 3 characters")
    .max(30, "Display name is too long")
    .trim(),
});


// 2. Schema for Changing Password (UPDATED)
export const changePasswordSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string(),
  confirmNewPassword: z.string()
}).refine((data) => data.newPassword === data.confirmNewPassword, { 
  path: ["confirmNewPassword"],
});