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
import { NullableStringFieldUpdateOperationsInputSchema } from './NullableStringFieldUpdateOperationsInputSchema';
import { PartyParticipantUncheckedUpdateManyWithoutPartyNestedInputSchema } from './PartyParticipantUncheckedUpdateManyWithoutPartyNestedInputSchema';
import { NotificationUncheckedUpdateManyWithoutRelatedPartyNestedInputSchema } from './NotificationUncheckedUpdateManyWithoutRelatedPartyNestedInputSchema';

export const PartyUncheckedUpdateInputSchema: z.ZodType<Prisma.PartyUncheckedUpdateInput> = z.strictObject({
  roomCode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => PartyTypeSchema), z.lazy(() => EnumPartyTypeFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  gameType: z.union([ z.lazy(() => GameTypeSchema), z.lazy(() => EnumGameTypeFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => PartyStatusSchema), z.lazy(() => EnumPartyStatusFieldUpdateOperationsInputSchema) ]).optional(),
  quizPackId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  creatorId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  participants: z.lazy(() => PartyParticipantUncheckedUpdateManyWithoutPartyNestedInputSchema).optional(),
  notifications: z.lazy(() => NotificationUncheckedUpdateManyWithoutRelatedPartyNestedInputSchema).optional(),
});

export default PartyUncheckedUpdateInputSchema;
