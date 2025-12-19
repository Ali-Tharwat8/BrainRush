import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { PartyTypeSchema } from './PartyTypeSchema';
import { EnumPartyTypeFieldUpdateOperationsInputSchema } from './EnumPartyTypeFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { EnumGameTypeFieldUpdateOperationsInputSchema } from './EnumGameTypeFieldUpdateOperationsInputSchema';
import { PartyStatusSchema } from './PartyStatusSchema';
import { EnumPartyStatusFieldUpdateOperationsInputSchema } from './EnumPartyStatusFieldUpdateOperationsInputSchema';
import { UserUpdateOneRequiredWithoutCreatedPartiesNestedInputSchema } from './UserUpdateOneRequiredWithoutCreatedPartiesNestedInputSchema';
import { PartyParticipantUpdateManyWithoutPartyNestedInputSchema } from './PartyParticipantUpdateManyWithoutPartyNestedInputSchema';
import { NotificationUpdateManyWithoutRelatedPartyNestedInputSchema } from './NotificationUpdateManyWithoutRelatedPartyNestedInputSchema';

export const PartyUpdateWithoutQuizPackInputSchema: z.ZodType<Prisma.PartyUpdateWithoutQuizPackInput> = z.strictObject({
  roomCode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => PartyTypeSchema), z.lazy(() => EnumPartyTypeFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  gameType: z.union([ z.lazy(() => GameTypeSchema), z.lazy(() => EnumGameTypeFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => PartyStatusSchema), z.lazy(() => EnumPartyStatusFieldUpdateOperationsInputSchema) ]).optional(),
  creator: z.lazy(() => UserUpdateOneRequiredWithoutCreatedPartiesNestedInputSchema).optional(),
  participants: z.lazy(() => PartyParticipantUpdateManyWithoutPartyNestedInputSchema).optional(),
  notifications: z.lazy(() => NotificationUpdateManyWithoutRelatedPartyNestedInputSchema).optional(),
});

export default PartyUpdateWithoutQuizPackInputSchema;
