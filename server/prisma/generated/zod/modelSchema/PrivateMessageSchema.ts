import { z } from 'zod';

/////////////////////////////////////////
// PRIVATE MESSAGE SCHEMA
/////////////////////////////////////////

export const PrivateMessageSchema = z.object({
  id: z.string(),
  content: z.string(),
  creationDate: z.coerce.date(),
  senderId: z.string(),
  receiverId: z.string(),
})

export type PrivateMessage = z.infer<typeof PrivateMessageSchema>

export default PrivateMessageSchema;
