import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { EnumUserStatusFilterSchema } from './EnumUserStatusFilterSchema';
import { UserStatusSchema } from './UserStatusSchema';
import { EnumRoleFilterSchema } from './EnumRoleFilterSchema';
import { RoleSchema } from './RoleSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { DateTimeNullableFilterSchema } from './DateTimeNullableFilterSchema';
import { RefreshTokenListRelationFilterSchema } from './RefreshTokenListRelationFilterSchema';
import { UserProfileNullableRelationFilterSchema } from './UserProfileNullableRelationFilterSchema';
import { UserProfileWhereInputSchema } from './UserProfileWhereInputSchema';
import { AccessoryListRelationFilterSchema } from './AccessoryListRelationFilterSchema';
import { AccessoryNullableRelationFilterSchema } from './AccessoryNullableRelationFilterSchema';
import { AccessoryWhereInputSchema } from './AccessoryWhereInputSchema';
import { AchievementListRelationFilterSchema } from './AchievementListRelationFilterSchema';
import { PrivateMessageListRelationFilterSchema } from './PrivateMessageListRelationFilterSchema';
import { RequestListRelationFilterSchema } from './RequestListRelationFilterSchema';
import { UserListRelationFilterSchema } from './UserListRelationFilterSchema';
import { QuizPackListRelationFilterSchema } from './QuizPackListRelationFilterSchema';
import { PartyListRelationFilterSchema } from './PartyListRelationFilterSchema';
import { PartyParticipantListRelationFilterSchema } from './PartyParticipantListRelationFilterSchema';
import { ReportListRelationFilterSchema } from './ReportListRelationFilterSchema';
import { NotificationListRelationFilterSchema } from './NotificationListRelationFilterSchema';
import { WordListRelationFilterSchema } from './WordListRelationFilterSchema';

export const UserWhereUniqueInputSchema: z.ZodType<Prisma.UserWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    username: z.string(),
    email: z.string(),
  }),
  z.object({
    id: z.string(),
    username: z.string(),
  }),
  z.object({
    id: z.string(),
    email: z.string(),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    username: z.string(),
    email: z.string(),
  }),
  z.object({
    username: z.string(),
  }),
  z.object({
    email: z.string(),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  username: z.string().optional(),
  email: z.string().optional(),
  AND: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  password: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => EnumUserStatusFilterSchema), z.lazy(() => UserStatusSchema) ]).optional(),
  role: z.union([ z.lazy(() => EnumRoleFilterSchema), z.lazy(() => RoleSchema) ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  passwordResetToken: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  passwordResetExpires: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  equippedAccessoryId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  refreshTokens: z.lazy(() => RefreshTokenListRelationFilterSchema).optional(),
  userProfile: z.union([ z.lazy(() => UserProfileNullableRelationFilterSchema), z.lazy(() => UserProfileWhereInputSchema) ]).optional().nullable(),
  addedAccessories: z.lazy(() => AccessoryListRelationFilterSchema).optional(),
  ownedAccessories: z.lazy(() => AccessoryListRelationFilterSchema).optional(),
  equippedAccessory: z.union([ z.lazy(() => AccessoryNullableRelationFilterSchema), z.lazy(() => AccessoryWhereInputSchema) ]).optional().nullable(),
  achievements: z.lazy(() => AchievementListRelationFilterSchema).optional(),
  addedAchievements: z.lazy(() => AchievementListRelationFilterSchema).optional(),
  messagesSent: z.lazy(() => PrivateMessageListRelationFilterSchema).optional(),
  messagesReceived: z.lazy(() => PrivateMessageListRelationFilterSchema).optional(),
  requestsSent: z.lazy(() => RequestListRelationFilterSchema).optional(),
  friends: z.lazy(() => UserListRelationFilterSchema).optional(),
  friendOf: z.lazy(() => UserListRelationFilterSchema).optional(),
  addedPacks: z.lazy(() => QuizPackListRelationFilterSchema).optional(),
  createdParties: z.lazy(() => PartyListRelationFilterSchema).optional(),
  participatedParties: z.lazy(() => PartyParticipantListRelationFilterSchema).optional(),
  reportsFiled: z.lazy(() => ReportListRelationFilterSchema).optional(),
  reportsReceived: z.lazy(() => ReportListRelationFilterSchema).optional(),
  notificationsReceived: z.lazy(() => NotificationListRelationFilterSchema).optional(),
  notificationsCaused: z.lazy(() => NotificationListRelationFilterSchema).optional(),
  addedWords: z.lazy(() => WordListRelationFilterSchema).optional(),
}));

export default UserWhereUniqueInputSchema;
