import { z } from "zod";

export const updateProfileSchema = z.object({
  displayName: z.string().min(1, "Display name is required").optional(),
  bio: z.string().max(150, "Bio is too long").optional(),
  
 
  avatarUrl: z.string().url("Invalid image URL").optional(), 
});