import { z } from 'zod';

export const NotificationStatusSchema = z.enum(['accepted','rejected','pending','Read']);

export type NotificationStatusType = `${z.infer<typeof NotificationStatusSchema>}`

export default NotificationStatusSchema;
