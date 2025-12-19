import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { RefreshTokenOrderByRelationAggregateInputSchema } from './RefreshTokenOrderByRelationAggregateInputSchema';
import { UserProfileOrderByWithRelationInputSchema } from './UserProfileOrderByWithRelationInputSchema';
import { AccessoryOrderByRelationAggregateInputSchema } from './AccessoryOrderByRelationAggregateInputSchema';
import { AccessoryOrderByWithRelationInputSchema } from './AccessoryOrderByWithRelationInputSchema';
import { AchievementOrderByRelationAggregateInputSchema } from './AchievementOrderByRelationAggregateInputSchema';
import { PrivateMessageOrderByRelationAggregateInputSchema } from './PrivateMessageOrderByRelationAggregateInputSchema';
import { RequestOrderByRelationAggregateInputSchema } from './RequestOrderByRelationAggregateInputSchema';
import { UserOrderByRelationAggregateInputSchema } from './UserOrderByRelationAggregateInputSchema';
import { QuizPackOrderByRelationAggregateInputSchema } from './QuizPackOrderByRelationAggregateInputSchema';
import { PartyOrderByRelationAggregateInputSchema } from './PartyOrderByRelationAggregateInputSchema';
import { PartyParticipantOrderByRelationAggregateInputSchema } from './PartyParticipantOrderByRelationAggregateInputSchema';
import { ReportOrderByRelationAggregateInputSchema } from './ReportOrderByRelationAggregateInputSchema';
import { NotificationOrderByRelationAggregateInputSchema } from './NotificationOrderByRelationAggregateInputSchema';
import { WordOrderByRelationAggregateInputSchema } from './WordOrderByRelationAggregateInputSchema';

export const UserOrderByWithRelationInputSchema: z.ZodType<Prisma.UserOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  username: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  password: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  role: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  passwordResetToken: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  passwordResetExpires: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  equippedAccessoryId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  refreshTokens: z.lazy(() => RefreshTokenOrderByRelationAggregateInputSchema).optional(),
  userProfile: z.lazy(() => UserProfileOrderByWithRelationInputSchema).optional(),
  addedAccessories: z.lazy(() => AccessoryOrderByRelationAggregateInputSchema).optional(),
  ownedAccessories: z.lazy(() => AccessoryOrderByRelationAggregateInputSchema).optional(),
  equippedAccessory: z.lazy(() => AccessoryOrderByWithRelationInputSchema).optional(),
  achievements: z.lazy(() => AchievementOrderByRelationAggregateInputSchema).optional(),
  addedAchievements: z.lazy(() => AchievementOrderByRelationAggregateInputSchema).optional(),
  messagesSent: z.lazy(() => PrivateMessageOrderByRelationAggregateInputSchema).optional(),
  messagesReceived: z.lazy(() => PrivateMessageOrderByRelationAggregateInputSchema).optional(),
  requestsSent: z.lazy(() => RequestOrderByRelationAggregateInputSchema).optional(),
  friends: z.lazy(() => UserOrderByRelationAggregateInputSchema).optional(),
  friendOf: z.lazy(() => UserOrderByRelationAggregateInputSchema).optional(),
  addedPacks: z.lazy(() => QuizPackOrderByRelationAggregateInputSchema).optional(),
  createdParties: z.lazy(() => PartyOrderByRelationAggregateInputSchema).optional(),
  participatedParties: z.lazy(() => PartyParticipantOrderByRelationAggregateInputSchema).optional(),
  reportsFiled: z.lazy(() => ReportOrderByRelationAggregateInputSchema).optional(),
  reportsReceived: z.lazy(() => ReportOrderByRelationAggregateInputSchema).optional(),
  notificationsReceived: z.lazy(() => NotificationOrderByRelationAggregateInputSchema).optional(),
  notificationsCaused: z.lazy(() => NotificationOrderByRelationAggregateInputSchema).optional(),
  addedWords: z.lazy(() => WordOrderByRelationAggregateInputSchema).optional(),
});

export default UserOrderByWithRelationInputSchema;
