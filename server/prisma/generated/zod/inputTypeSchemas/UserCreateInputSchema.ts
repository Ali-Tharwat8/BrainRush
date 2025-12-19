import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserStatusSchema } from './UserStatusSchema';
import { RoleSchema } from './RoleSchema';
import { RefreshTokenCreateNestedManyWithoutUserInputSchema } from './RefreshTokenCreateNestedManyWithoutUserInputSchema';
import { UserProfileCreateNestedOneWithoutUserInputSchema } from './UserProfileCreateNestedOneWithoutUserInputSchema';
import { AccessoryCreateNestedManyWithoutAdderInputSchema } from './AccessoryCreateNestedManyWithoutAdderInputSchema';
import { AccessoryCreateNestedManyWithoutOwnersInputSchema } from './AccessoryCreateNestedManyWithoutOwnersInputSchema';
import { AccessoryCreateNestedOneWithoutEquippersInputSchema } from './AccessoryCreateNestedOneWithoutEquippersInputSchema';
import { AchievementCreateNestedManyWithoutOwnersInputSchema } from './AchievementCreateNestedManyWithoutOwnersInputSchema';
import { AchievementCreateNestedManyWithoutAdderInputSchema } from './AchievementCreateNestedManyWithoutAdderInputSchema';
import { PrivateMessageCreateNestedManyWithoutSenderInputSchema } from './PrivateMessageCreateNestedManyWithoutSenderInputSchema';
import { PrivateMessageCreateNestedManyWithoutReceiverInputSchema } from './PrivateMessageCreateNestedManyWithoutReceiverInputSchema';
import { RequestCreateNestedManyWithoutSenderInputSchema } from './RequestCreateNestedManyWithoutSenderInputSchema';
import { UserCreateNestedManyWithoutFriendOfInputSchema } from './UserCreateNestedManyWithoutFriendOfInputSchema';
import { UserCreateNestedManyWithoutFriendsInputSchema } from './UserCreateNestedManyWithoutFriendsInputSchema';
import { QuizPackCreateNestedManyWithoutAdderInputSchema } from './QuizPackCreateNestedManyWithoutAdderInputSchema';
import { PartyCreateNestedManyWithoutCreatorInputSchema } from './PartyCreateNestedManyWithoutCreatorInputSchema';
import { PartyParticipantCreateNestedManyWithoutUserInputSchema } from './PartyParticipantCreateNestedManyWithoutUserInputSchema';
import { ReportCreateNestedManyWithoutReporterInputSchema } from './ReportCreateNestedManyWithoutReporterInputSchema';
import { ReportCreateNestedManyWithoutReportedInputSchema } from './ReportCreateNestedManyWithoutReportedInputSchema';
import { NotificationCreateNestedManyWithoutTargetUserInputSchema } from './NotificationCreateNestedManyWithoutTargetUserInputSchema';
import { NotificationCreateNestedManyWithoutCauserUserInputSchema } from './NotificationCreateNestedManyWithoutCauserUserInputSchema';
import { WordCreateNestedManyWithoutAddedByInputSchema } from './WordCreateNestedManyWithoutAddedByInputSchema';

export const UserCreateInputSchema: z.ZodType<Prisma.UserCreateInput> = z.strictObject({
  id: z.string().optional(),
  username: z.string(),
  email: z.string(),
  password: z.string(),
  status: z.lazy(() => UserStatusSchema).optional(),
  role: z.lazy(() => RoleSchema).optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  passwordResetToken: z.string().optional().nullable(),
  passwordResetExpires: z.coerce.date().optional().nullable(),
  refreshTokens: z.lazy(() => RefreshTokenCreateNestedManyWithoutUserInputSchema).optional(),
  userProfile: z.lazy(() => UserProfileCreateNestedOneWithoutUserInputSchema).optional(),
  addedAccessories: z.lazy(() => AccessoryCreateNestedManyWithoutAdderInputSchema).optional(),
  ownedAccessories: z.lazy(() => AccessoryCreateNestedManyWithoutOwnersInputSchema).optional(),
  equippedAccessory: z.lazy(() => AccessoryCreateNestedOneWithoutEquippersInputSchema).optional(),
  achievements: z.lazy(() => AchievementCreateNestedManyWithoutOwnersInputSchema).optional(),
  addedAchievements: z.lazy(() => AchievementCreateNestedManyWithoutAdderInputSchema).optional(),
  messagesSent: z.lazy(() => PrivateMessageCreateNestedManyWithoutSenderInputSchema).optional(),
  messagesReceived: z.lazy(() => PrivateMessageCreateNestedManyWithoutReceiverInputSchema).optional(),
  requestsSent: z.lazy(() => RequestCreateNestedManyWithoutSenderInputSchema).optional(),
  friends: z.lazy(() => UserCreateNestedManyWithoutFriendOfInputSchema).optional(),
  friendOf: z.lazy(() => UserCreateNestedManyWithoutFriendsInputSchema).optional(),
  addedPacks: z.lazy(() => QuizPackCreateNestedManyWithoutAdderInputSchema).optional(),
  createdParties: z.lazy(() => PartyCreateNestedManyWithoutCreatorInputSchema).optional(),
  participatedParties: z.lazy(() => PartyParticipantCreateNestedManyWithoutUserInputSchema).optional(),
  reportsFiled: z.lazy(() => ReportCreateNestedManyWithoutReporterInputSchema).optional(),
  reportsReceived: z.lazy(() => ReportCreateNestedManyWithoutReportedInputSchema).optional(),
  notificationsReceived: z.lazy(() => NotificationCreateNestedManyWithoutTargetUserInputSchema).optional(),
  notificationsCaused: z.lazy(() => NotificationCreateNestedManyWithoutCauserUserInputSchema).optional(),
  addedWords: z.lazy(() => WordCreateNestedManyWithoutAddedByInputSchema).optional(),
});

export default UserCreateInputSchema;
