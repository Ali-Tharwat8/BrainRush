import { z } from 'zod';
import type { Prisma } from '@prisma/client';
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

export const UserIncludeSchema: z.ZodType<Prisma.UserInclude> = z.object({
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
}).strict();

export default UserIncludeSchema;
