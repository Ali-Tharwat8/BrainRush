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
import { QuizPackUpdateOneWithoutPartiesNestedInputSchema } from './QuizPackUpdateOneWithoutPartiesNestedInputSchema';
import { UserUpdateOneRequiredWithoutCreatedPartiesNestedInputSchema } from './UserUpdateOneRequiredWithoutCreatedPartiesNestedInputSchema';
import { PartyParticipantUpdateManyWithoutPartyNestedInputSchema } from './PartyParticipantUpdateManyWithoutPartyNestedInputSchema';

export const PartyUpdateWithoutNotificationsInputSchema: z.ZodType<Prisma.PartyUpdateWithoutNotificationsInput> = z.strictObject({
  roomCode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => PartyTypeSchema), z.lazy(() => EnumPartyTypeFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  gameType: z.union([ z.lazy(() => GameTypeSchema), z.lazy(() => EnumGameTypeFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => PartyStatusSchema), z.lazy(() => EnumPartyStatusFieldUpdateOperationsInputSchema) ]).optional(),
  quizPack: z.lazy(() => QuizPackUpdateOneWithoutPartiesNestedInputSchema).optional(),
  creator: z.lazy(() => UserUpdateOneRequiredWithoutCreatedPartiesNestedInputSchema).optional(),
  participants: z.lazy(() => PartyParticipantUpdateManyWithoutPartyNestedInputSchema).optional(),
});

export default PartyUpdateWithoutNotificationsInputSchema;
