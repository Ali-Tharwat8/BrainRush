import { z } from 'zod';

export const updateProfileSchema = z.object({
 
  displayName: z.string().min(2, "Name is too short").max(30, "Name is too long").optional(),
  
  
  bio: z.string().max(150, "Bio cannot exceed 150 characters").optional(),
  
  
  avatarUrl: z.string().optional() 
}).strict();


export const sendFriendRequestSchema = z.object({
  targetUserId: z.string().uuid({ message: "Invalid User ID format" })
}).strict();