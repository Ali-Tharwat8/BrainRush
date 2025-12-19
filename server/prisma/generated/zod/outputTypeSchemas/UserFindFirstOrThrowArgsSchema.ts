import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserIncludeSchema } from '../inputTypeSchemas/UserIncludeSchema'
import { UserWhereInputSchema } from '../inputTypeSchemas/UserWhereInputSchema'
import { UserOrderByWithRelationInputSchema } from '../inputTypeSchemas/UserOrderByWithRelationInputSchema'
import { UserWhereUniqueInputSchema } from '../inputTypeSchemas/UserWhereUniqueInputSchema'
import { UserScalarFieldEnumSchema } from '../inputTypeSchemas/UserScalarFieldEnumSchema'
import { RefreshTokenFindManyArgsSchema } from "../outputTypeSchemas/RefreshTokenFindManyArgsSchema"
import { UserProfileArgsSchema } from "../outputTypeSchemas/UserProfileArgsSchema"
import { AccessoryFindManyArgsSchema } from "../outputTypeSchemas/AccessoryFindManyArgsSchema"
import { AccessoryArgsSchema } from "../outputTypeSchemas/AccessoryArgsSchema"
import { AchievementFindManyArgsSchema } from "../outputTypeSchemas/AchievementFindManyArgsSchema"
import { PrivateMessageFindManyArgsSchema } from "../outputTypeSchemas/PrivateMessageFindManyArgsSchema"
import { RequestFindManyArgsSchema } from "../outputTypeSchemas/RequestFindManyArgsSchema"
import { UserFindManyArgsSchema } from "../outputTypeSchemas/UserFindManyArgsSchema"
import { QuizPackFindManyArgsSchema } from "../outputTypeSchemas/QuizPackFindManyArgsSchema"
import { PartyFindManyArgsSchema } from "../outputTypeSchemas/PartyFindManyArgsSchema"
import { PartyParticipantFindManyArgsSchema } from "../outputTypeSchemas/PartyParticipantFindManyArgsSchema"
import { ReportFindManyArgsSchema } from "../outputTypeSchemas/ReportFindManyArgsSchema"
import { NotificationFindManyArgsSchema } from "../outputTypeSchemas/NotificationFindManyArgsSchema"
import { WordFindManyArgsSchema } from "../outputTypeSchemas/WordFindManyArgsSchema"
import { UserCountOutputTypeArgsSchema } from "../outputTypeSchemas/UserCountOutputTypeArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const UserSelectSchema: z.ZodType<Prisma.UserSelect> = z.object({
  id: z.boolean().optional(),
  username: z.boolean().optional(),
  email: z.boolean().optional(),
  password: z.boolean().optional(),
  status: z.boolean().optional(),
  role: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  passwordResetToken: z.boolean().optional(),
  passwordResetExpires: z.boolean().optional(),
  equippedAccessoryId: z.boolean().optional(),
  refreshTokens: z.union([z.boolean(),z.lazy(() => RefreshTokenFindManyArgsSchema)]).optional(),
  userProfile: z.union([z.boolean(),z.lazy(() => UserProfileArgsSchema)]).optional(),
  addedAccessories: z.union([z.boolean(),z.lazy(() => AccessoryFindManyArgsSchema)]).optional(),
  ownedAccessories: z.union([z.boolean(),z.lazy(() => AccessoryFindManyArgsSchema)]).optional(),
  equippedAccessory: z.union([z.boolean(),z.lazy(() => AccessoryArgsSchema)]).optional(),
  achievements: z.union([z.boolean(),z.lazy(() => AchievementFindManyArgsSchema)]).optional(),
  addedAchievements: z.union([z.boolean(),z.lazy(() => AchievementFindManyArgsSchema)]).optional(),
  messagesSent: z.union([z.boolean(),z.lazy(() => PrivateMessageFindManyArgsSchema)]).optional(),
  messagesReceived: z.union([z.boolean(),z.lazy(() => PrivateMessageFindManyArgsSchema)]).optional(),
  requestsSent: z.union([z.boolean(),z.lazy(() => RequestFindManyArgsSchema)]).optional(),
  friends: z.union([z.boolean(),z.lazy(() => UserFindManyArgsSchema)]).optional(),
  friendOf: z.union([z.boolean(),z.lazy(() => UserFindManyArgsSchema)]).optional(),
  addedPacks: z.union([z.boolean(),z.lazy(() => QuizPackFindManyArgsSchema)]).optional(),
  createdParties: z.union([z.boolean(),z.lazy(() => PartyFindManyArgsSchema)]).optional(),
  participatedParties: z.union([z.boolean(),z.lazy(() => PartyParticipantFindManyArgsSchema)]).optional(),
  reportsFiled: z.union([z.boolean(),z.lazy(() => ReportFindManyArgsSchema)]).optional(),
  reportsReceived: z.union([z.boolean(),z.lazy(() => ReportFindManyArgsSchema)]).optional(),
  notificationsReceived: z.union([z.boolean(),z.lazy(() => NotificationFindManyArgsSchema)]).optional(),
  notificationsCaused: z.union([z.boolean(),z.lazy(() => NotificationFindManyArgsSchema)]).optional(),
  addedWords: z.union([z.boolean(),z.lazy(() => WordFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => UserCountOutputTypeArgsSchema)]).optional(),
}).strict()

export const UserFindFirstOrThrowArgsSchema: z.ZodType<Prisma.UserFindFirstOrThrowArgs> = z.object({
  select: UserSelectSchema.optional(),
  include: z.lazy(() => UserIncludeSchema).optional(),
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema, UserScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export default UserFindFirstOrThrowArgsSchema;
