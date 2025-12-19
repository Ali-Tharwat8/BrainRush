import { z } from "zod";

export const respondFriendRequestSchema = z.object({
  requestId: z.string().uuid("Invalid Request ID"),
  action: z.enum(['accept', 'reject'], { 
    errorMap: () => ({ message: "Action must be 'accept' or 'reject'" }) 
  })
});