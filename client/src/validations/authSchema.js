import { z } from "zod";

// --- SIGNUP SCHEMA ---
export const signupSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  username: z.string().min(3, { message: "Username must be at least 3 characters" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"], // Error will show under the confirmPassword field
});

// --- LOGIN SCHEMA ---
export const loginSchema = z.object({
  identifier: z.string().min(1, { message: "Email or Username is required" }),
  password: z.string().min(1, { message: "Password is required" }),
});

// --- 3. FORGOT PASSWORD SCHEMA ---
export const forgotPasswordSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
});

// --- 4. RESET PASSWORD SCHEMA ---
export const resetPasswordSchema = z.object({
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});