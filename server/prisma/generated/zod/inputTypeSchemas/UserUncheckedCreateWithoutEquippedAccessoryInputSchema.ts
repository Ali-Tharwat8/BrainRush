import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserStatusSchema } from './UserStatusSchema';
import { RoleSchema } from './RoleSchema';
import { RefreshTokenUncheckedCreateNestedManyWithoutUserInputSchema } from './RefreshTokenUncheckedCreateNestedManyWithoutUserInputSchema';
import { UserProfileUncheckedCreateNestedOneWithoutUserInputSchema } from './UserProfileUncheckedCreateNestedOneWithoutUserInputSchema';
import { AccessoryUncheckedCreateNestedManyWithoutAdderInputSchema } from './AccessoryUncheckedCreateNestedManyWithoutAdderInputSchema';
import { AccessoryUncheckedCreateNestedManyWithoutOwnersInputSchema } from './AccessoryUncheckedCreateNestedManyWithoutOwnersInputSchema';
import { AchievementUncheckedCreateNestedManyWithoutOwnersInputSchema } from './AchievementUncheckedCreateNestedManyWithoutOwnersInputSchema';
import { AchievementUncheckedCreateNestedManyWithoutAdderInputSchema } from './AchievementUncheckedCreateNestedManyWithoutAdderInputSchema';
import { PrivateMessageUncheckedCreateNestedManyWithoutSenderInputSchema } from './PrivateMessageUncheckedCreateNestedManyWithoutSenderInputSchema';
import { PrivateMessageUncheckedCreateNestedManyWithoutReceiverInputSchema } from './PrivateMessageUncheckedCreateNestedManyWithoutReceiverInputSchema';
import { RequestUncheckedCreateNestedManyWithoutSenderInputSchema } from './RequestUncheckedCreateNestedManyWithoutSenderInputSchema';
import { UserUncheckedCreateNestedManyWithoutFriendOfInputSchema } from './UserUncheckedCreateNestedManyWithoutFriendOfInputSchema';
import { UserUncheckedCreateNestedManyWithoutFriendsInputSchema } from './UserUncheckedCreateNestedManyWithoutFriendsInputSchema';
import { QuizPackUncheckedCreateNestedManyWithoutAdderInputSchema } from './QuizPackUncheckedCreateNestedManyWithoutAdderInputSchema';
import { PartyUncheckedCreateNestedManyWithoutCreatorInputSchema } from './PartyUncheckedCreateNestedManyWithoutCreatorInputSchema';
import { PartyParticipantUncheckedCreateNestedManyWithoutUserInputSchema } from './PartyParticipantUncheckedCreateNestedManyWithoutUserInputSchema';
import { ReportUncheckedCreateNestedManyWithoutReporterInputSchema } from './ReportUncheckedCreateNestedManyWithoutReporterInputSchema';
import { ReportUncheckedCreateNestedManyWithoutReportedInputSchema } from './ReportUncheckedCreateNestedManyWithoutReportedInputSchema';
import { NotificationUncheckedCreateNestedManyWithoutTargetUserInputSchema } from './NotificationUncheckedCreateNestedManyWithoutTargetUserInputSchema';
import { NotificationUncheckedCreateNestedManyWithoutCauserUserInputSchema } from './NotificationUncheckedCreateNestedManyWithoutCauserUserInputSchema';
import { WordUncheckedCreateNestedManyWithoutAddedByInputSchema } from './WordUncheckedCreateNestedManyWithoutAddedByInputSchema';

export const UserUncheckedCreateWithoutEquippedAccessoryInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutEquippedAccessoryInput> = z.strictObject({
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
  refreshTokens: z.lazy(() => RefreshTokenUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  userProfile: z.lazy(() => UserProfileUncheckedCreateNestedOneWithoutUserInputSchema).optional(),
  addedAccessories: z.lazy(() => AccessoryUncheckedCreateNestedManyWithoutAdderInputSchema).optional(),
  ownedAccessories: z.lazy(() => AccessoryUncheckedCreateNestedManyWithoutOwnersInputSchema).optional(),
  achievements: z.lazy(() => AchievementUncheckedCreateNestedManyWithoutOwnersInputSchema).optional(),
  addedAchievements: z.lazy(() => AchievementUncheckedCreateNestedManyWithoutAdderInputSchema).optional(),
  messagesSent: z.lazy(() => PrivateMessageUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
  messagesReceived: z.lazy(() => PrivateMessageUncheckedCreateNestedManyWithoutReceiverInputSchema).optional(),
  requestsSent: z.lazy(() => RequestUncheckedCreateNestedManyWithoutSenderInputSchema).optional(),
  friends: z.lazy(() => UserUncheckedCreateNestedManyWithoutFriendOfInputSchema).optional(),
  friendOf: z.lazy(() => UserUncheckedCreateNestedManyWithoutFriendsInputSchema).optional(),
  addedPacks: z.lazy(() => QuizPackUncheckedCreateNestedManyWithoutAdderInputSchema).optional(),
  createdParties: z.lazy(() => PartyUncheckedCreateNestedManyWithoutCreatorInputSchema).optional(),
  participatedParties: z.lazy(() => PartyParticipantUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  reportsFiled: z.lazy(() => ReportUncheckedCreateNestedManyWithoutReporterInputSchema).optional(),
  reportsReceived: z.lazy(() => ReportUncheckedCreateNestedManyWithoutReportedInputSchema).optional(),
  notificationsReceived: z.lazy(() => NotificationUncheckedCreateNestedManyWithoutTargetUserInputSchema).optional(),
  notificationsCaused: z.lazy(() => NotificationUncheckedCreateNestedManyWithoutCauserUserInputSchema).optional(),
  addedWords: z.lazy(() => WordUncheckedCreateNestedManyWithoutAddedByInputSchema).optional(),
});

export default UserUncheckedCreateWithoutEquippedAccessoryInputSchema;
