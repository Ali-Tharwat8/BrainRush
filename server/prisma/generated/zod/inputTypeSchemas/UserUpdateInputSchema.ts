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
import { RefreshTokenUpdateManyWithoutUserNestedInputSchema } from './RefreshTokenUpdateManyWithoutUserNestedInputSchema';
import { UserProfileUpdateOneWithoutUserNestedInputSchema } from './UserProfileUpdateOneWithoutUserNestedInputSchema';
import { AccessoryUpdateManyWithoutAdderNestedInputSchema } from './AccessoryUpdateManyWithoutAdderNestedInputSchema';
import { AccessoryUpdateManyWithoutOwnersNestedInputSchema } from './AccessoryUpdateManyWithoutOwnersNestedInputSchema';
import { AccessoryUpdateOneWithoutEquippersNestedInputSchema } from './AccessoryUpdateOneWithoutEquippersNestedInputSchema';
import { AchievementUpdateManyWithoutOwnersNestedInputSchema } from './AchievementUpdateManyWithoutOwnersNestedInputSchema';
import { AchievementUpdateManyWithoutAdderNestedInputSchema } from './AchievementUpdateManyWithoutAdderNestedInputSchema';
import { PrivateMessageUpdateManyWithoutSenderNestedInputSchema } from './PrivateMessageUpdateManyWithoutSenderNestedInputSchema';
import { PrivateMessageUpdateManyWithoutReceiverNestedInputSchema } from './PrivateMessageUpdateManyWithoutReceiverNestedInputSchema';
import { RequestUpdateManyWithoutSenderNestedInputSchema } from './RequestUpdateManyWithoutSenderNestedInputSchema';
import { UserUpdateManyWithoutFriendOfNestedInputSchema } from './UserUpdateManyWithoutFriendOfNestedInputSchema';
import { UserUpdateManyWithoutFriendsNestedInputSchema } from './UserUpdateManyWithoutFriendsNestedInputSchema';
import { QuizPackUpdateManyWithoutAdderNestedInputSchema } from './QuizPackUpdateManyWithoutAdderNestedInputSchema';
import { PartyUpdateManyWithoutCreatorNestedInputSchema } from './PartyUpdateManyWithoutCreatorNestedInputSchema';
import { PartyParticipantUpdateManyWithoutUserNestedInputSchema } from './PartyParticipantUpdateManyWithoutUserNestedInputSchema';
import { ReportUpdateManyWithoutReporterNestedInputSchema } from './ReportUpdateManyWithoutReporterNestedInputSchema';
import { ReportUpdateManyWithoutReportedNestedInputSchema } from './ReportUpdateManyWithoutReportedNestedInputSchema';
import { NotificationUpdateManyWithoutTargetUserNestedInputSchema } from './NotificationUpdateManyWithoutTargetUserNestedInputSchema';
import { NotificationUpdateManyWithoutCauserUserNestedInputSchema } from './NotificationUpdateManyWithoutCauserUserNestedInputSchema';
import { WordUpdateManyWithoutAddedByNestedInputSchema } from './WordUpdateManyWithoutAddedByNestedInputSchema';

export const UserUpdateInputSchema: z.ZodType<Prisma.UserUpdateInput> = z.strictObject({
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
  refreshTokens: z.lazy(() => RefreshTokenUpdateManyWithoutUserNestedInputSchema).optional(),
  userProfile: z.lazy(() => UserProfileUpdateOneWithoutUserNestedInputSchema).optional(),
  addedAccessories: z.lazy(() => AccessoryUpdateManyWithoutAdderNestedInputSchema).optional(),
  ownedAccessories: z.lazy(() => AccessoryUpdateManyWithoutOwnersNestedInputSchema).optional(),
  equippedAccessory: z.lazy(() => AccessoryUpdateOneWithoutEquippersNestedInputSchema).optional(),
  achievements: z.lazy(() => AchievementUpdateManyWithoutOwnersNestedInputSchema).optional(),
  addedAchievements: z.lazy(() => AchievementUpdateManyWithoutAdderNestedInputSchema).optional(),
  messagesSent: z.lazy(() => PrivateMessageUpdateManyWithoutSenderNestedInputSchema).optional(),
  messagesReceived: z.lazy(() => PrivateMessageUpdateManyWithoutReceiverNestedInputSchema).optional(),
  requestsSent: z.lazy(() => RequestUpdateManyWithoutSenderNestedInputSchema).optional(),
  friends: z.lazy(() => UserUpdateManyWithoutFriendOfNestedInputSchema).optional(),
  friendOf: z.lazy(() => UserUpdateManyWithoutFriendsNestedInputSchema).optional(),
  addedPacks: z.lazy(() => QuizPackUpdateManyWithoutAdderNestedInputSchema).optional(),
  createdParties: z.lazy(() => PartyUpdateManyWithoutCreatorNestedInputSchema).optional(),
  participatedParties: z.lazy(() => PartyParticipantUpdateManyWithoutUserNestedInputSchema).optional(),
  reportsFiled: z.lazy(() => ReportUpdateManyWithoutReporterNestedInputSchema).optional(),
  reportsReceived: z.lazy(() => ReportUpdateManyWithoutReportedNestedInputSchema).optional(),
  notificationsReceived: z.lazy(() => NotificationUpdateManyWithoutTargetUserNestedInputSchema).optional(),
  notificationsCaused: z.lazy(() => NotificationUpdateManyWithoutCauserUserNestedInputSchema).optional(),
  addedWords: z.lazy(() => WordUpdateManyWithoutAddedByNestedInputSchema).optional(),
});

export default UserUpdateInputSchema;
