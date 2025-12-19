import { z } from 'zod';

export const NotificationTypeSchema = z.enum(['FriendRequest','InviteToParty','ReportResponse','RequestResponse']);

export type NotificationTypeType = `${z.infer<typeof NotificationTypeSchema>}`

export default NotificationTypeSchema;
