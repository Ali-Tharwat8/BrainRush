import { z } from 'zod';
import { NotificationTypeSchema } from '../inputTypeSchemas/NotificationTypeSchema'
import { NotificationStatusSchema } from '../inputTypeSchemas/NotificationStatusSchema'

/////////////////////////////////////////
// NOTIFICATION SCHEMA
/////////////////////////////////////////

export const NotificationSchema = z.object({
  type: NotificationTypeSchema,
  status: NotificationStatusSchema,
  id: z.string(),
  content: z.string().nullable(),
  createdAt: z.coerce.date(),
  targetId: z.string(),
  causerId: z.string(),
  partyRoomCode: z.string().nullable(),
  reportId: z.string().nullable(),
  requestId: z.string().nullable(),
})

export type Notification = z.infer<typeof NotificationSchema>

export default NotificationSchema;
