import { z } from "zod";

export const createPartyFormSchema = z.object({
  name: z.string().min(3, { message: "Party name must be at least 3 characters" }).max(20, { message: "Name must be under 20 characters" }),
  // Ensure the values match your Prisma Enum exactly
  gameType: z.enum(["HungMan", "Quiz"], { required_error: "Please select a game mode" }),
  type: z.enum(["public", "private"], { required_error: "Please select privacy setting" }),
});

export const joinPartyFormSchema = z.object({
  roomCode: z
    .string()
    .min(6, { message: "Code must be exactly 6 characters" })
    .max(6, { message: "Code must be exactly 6 characters" })
    .regex(/^[A-Z0-9]+$/, { message: "Code must be alphanumeric (A-Z, 0-9)" }),
});