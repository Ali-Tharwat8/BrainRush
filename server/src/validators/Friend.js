import { z } from 'zod';


export const sendFriendRequestSchema = z.object({
  targetUserId: z.string().uuid({ message: "Invalid User ID format" })
}).strict();


export const respondFriendRequestSchema = z.object({
  requestId: z.string().uuid({ message: "Invalid Request ID" }),
  action: z.enum(['accept', 'reject'], { 
    errorMap: () => ({ message: "Action must be 'accept' or 'reject'" }) 
  })
}).strict();

export const removeFriendSchema = z.object({
  friendId: z.string().uuid({ message: "Invalid Friend ID" })
}).strict();