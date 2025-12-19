import { z } from 'zod';

export const createPartySchema = z.object({
  name: z.string().min(3, "Party name is required"), 
  gameType: z.enum(["HungMan", "Quiz"]),
  type: z.enum(["public", "private"]).default("public")
});

export const joinPartySchema = z.object({
  roomCode: z.string().min(3, "Room code is required")
});