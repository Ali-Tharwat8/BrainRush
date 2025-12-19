import { z } from 'zod';


export const buyItemSchema = z.object({
  accessoryId: z.string().uuid("Invalid Item ID"), 
}).strict();