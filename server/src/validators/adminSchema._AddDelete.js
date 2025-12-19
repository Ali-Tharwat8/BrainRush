import { z } from "zod";

export const createUserSchema = z.object({
  username: z.string()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be under 20 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
  
  email: z.string()
    .email("Invalid email format"),
  
  role: z.enum(["admin", "moderator"], {
    errorMap: () => ({ message: "Role must be either 'admin' or 'moderator'" })
  })
});