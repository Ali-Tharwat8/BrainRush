import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { UserStatusSchema } from './UserStatusSchema';
import { EnumUserStatusFieldUpdateOperationsInputSchema } from './EnumUserStatusFieldUpdateOperationsInputSchema';
import { RoleSchema } from './RoleSchema';
import { EnumRoleFieldUpdateOperationsInputSchema } from './EnumRoleFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { NullableStringFieldUpdateOperationsInputSchema } from './NullableStringFieldUpdateOperationsInputSchema';
import { NullableDateTimeFieldUpdateOperationsInputSchema } from './NullableDateTimeFieldUpdateOperationsInputSchema';
import { RefreshTokenUncheckedUpdateManyWithoutUserNestedInputSchema } from './RefreshTokenUncheckedUpdateManyWithoutUserNestedInputSchema';
import { UserProfileUncheckedUpdateOneWithoutUserNestedInputSchema } from './UserProfileUncheckedUpdateOneWithoutUserNestedInputSchema';
import { AccessoryUncheckedUpdateManyWithoutAdderNestedInputSchema } from './AccessoryUncheckedUpdateManyWithoutAdderNestedInputSchema';
import { AccessoryUncheckedUpdateManyWithoutOwnersNestedInputSchema } from './AccessoryUncheckedUpdateManyWithoutOwnersNestedInputSchema';
import { AchievementUncheckedUpdateManyWithoutOwnersNestedInputSchema } from './AchievementUncheckedUpdateManyWithoutOwnersNestedInputSchema';
import { AchievementUncheckedUpdateManyWithoutAdderNestedInputSchema } from './AchievementUncheckedUpdateManyWithoutAdderNestedInputSchema';
import { PrivateMessageUncheckedUpdateManyWithoutSenderNestedInputSchema } from './PrivateMessageUncheckedUpdateManyWithoutSenderNestedInputSchema';
import { PrivateMessageUncheckedUpdateManyWithoutReceiverNestedInputSchema } from './PrivateMessageUncheckedUpdateManyWithoutReceiverNestedInputSchema';
import { RequestUncheckedUpdateManyWithoutSenderNestedInputSchema } from './RequestUncheckedUpdateManyWithoutSenderNestedInputSchema';
import { UserUncheckedUpdateManyWithoutFriendOfNestedInputSchema } from './UserUncheckedUpdateManyWithoutFriendOfNestedInputSchema';
import { UserUncheckedUpdateManyWithoutFriendsNestedInputSchema } from './UserUncheckedUpdateManyWithoutFriendsNestedInputSchema';
import { QuizPackUncheckedUpdateManyWithoutAdderNestedInputSchema } from './QuizPackUncheckedUpdateManyWithoutAdderNestedInputSchema';
import { PartyUncheckedUpdateManyWithoutCreatorNestedInputSchema } from './PartyUncheckedUpdateManyWithoutCreatorNestedInputSchema';
import { PartyParticipantUncheckedUpdateManyWithoutUserNestedInputSchema } from './PartyParticipantUncheckedUpdateManyWithoutUserNestedInputSchema';
import { ReportUncheckedUpdateManyWithoutReporterNestedInputSchema } from './ReportUncheckedUpdateManyWithoutReporterNestedInputSchema';
import { ReportUncheckedUpdateManyWithoutReportedNestedInputSchema } from './ReportUncheckedUpdateManyWithoutReportedNestedInputSchema';
import { NotificationUncheckedUpdateManyWithoutTargetUserNestedInputSchema } from './NotificationUncheckedUpdateManyWithoutTargetUserNestedInputSchema';
import { NotificationUncheckedUpdateManyWithoutCauserUserNestedInputSchema } from './NotificationUncheckedUpdateManyWithoutCauserUserNestedInputSchema';
import { WordUncheckedUpdateManyWithoutAddedByNestedInputSchema } from './WordUncheckedUpdateManyWithoutAddedByNestedInputSchema';

export const UserUncheckedUpdateInputSchema: z.ZodType<Prisma.UserUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  username: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  password: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => UserStatusSchema), z.lazy(() => EnumUserStatusFieldUpdateOperationsInputSchema) ]).optional(),
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  passwordResetToken: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  passwordResetExpires: z.union([ z.coerce.date(),z.lazy(() => NullableDateTimeFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  equippedAccessoryId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  refreshTokens: z.lazy(() => RefreshTokenUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  userProfile: z.lazy(() => UserProfileUncheckedUpdateOneWithoutUserNestedInputSchema).optional(),
  addedAccessories: z.lazy(() => AccessoryUncheckedUpdateManyWithoutAdderNestedInputSchema).optional(),
  ownedAccessories: z.lazy(() => AccessoryUncheckedUpdateManyWithoutOwnersNestedInputSchema).optional(),
  achievements: z.lazy(() => AchievementUncheckedUpdateManyWithoutOwnersNestedInputSchema).optional(),
  addedAchievements: z.lazy(() => AchievementUncheckedUpdateManyWithoutAdderNestedInputSchema).optional(),
  messagesSent: z.lazy(() => PrivateMessageUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
  messagesReceived: z.lazy(() => PrivateMessageUncheckedUpdateManyWithoutReceiverNestedInputSchema).optional(),
  requestsSent: z.lazy(() => RequestUncheckedUpdateManyWithoutSenderNestedInputSchema).optional(),
  friends: z.lazy(() => UserUncheckedUpdateManyWithoutFriendOfNestedInputSchema).optional(),
  friendOf: z.lazy(() => UserUncheckedUpdateManyWithoutFriendsNestedInputSchema).optional(),
  addedPacks: z.lazy(() => QuizPackUncheckedUpdateManyWithoutAdderNestedInputSchema).optional(),
  createdParties: z.lazy(() => PartyUncheckedUpdateManyWithoutCreatorNestedInputSchema).optional(),
  participatedParties: z.lazy(() => PartyParticipantUncheckedUpdateManyWithoutUserNestedInputSchema).optional(),
  reportsFiled: z.lazy(() => ReportUncheckedUpdateManyWithoutReporterNestedInputSchema).optional(),
  reportsReceived: z.lazy(() => ReportUncheckedUpdateManyWithoutReportedNestedInputSchema).optional(),
  notificationsReceived: z.lazy(() => NotificationUncheckedUpdateManyWithoutTargetUserNestedInputSchema).optional(),
  notificationsCaused: z.lazy(() => NotificationUncheckedUpdateManyWithoutCauserUserNestedInputSchema).optional(),
  addedWords: z.lazy(() => WordUncheckedUpdateManyWithoutAddedByNestedInputSchema).optional(),
});

export default UserUncheckedUpdateInputSchema;
