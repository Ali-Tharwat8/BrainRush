import { z } from 'zod';
import type { Prisma } from '@prisma/client';

export const UserCountOutputTypeSelectSchema: z.ZodType<Prisma.UserCountOutputTypeSelect> = z.object({
  refreshTokens: z.boolean().optional(),
  addedAccessories: z.boolean().optional(),
  ownedAccessories: z.boolean().optional(),
  achievements: z.boolean().optional(),
  addedAchievements: z.boolean().optional(),
  messagesSent: z.boolean().optional(),
  messagesReceived: z.boolean().optional(),
  requestsSent: z.boolean().optional(),
  friends: z.boolean().optional(),
  friendOf: z.boolean().optional(),
  addedPacks: z.boolean().optional(),
  createdParties: z.boolean().optional(),
  participatedParties: z.boolean().optional(),
  reportsFiled: z.boolean().optional(),
  reportsReceived: z.boolean().optional(),
  notificationsReceived: z.boolean().optional(),
  notificationsCaused: z.boolean().optional(),
  addedWords: z.boolean().optional(),
}).strict();

export default UserCountOutputTypeSelectSchema;
