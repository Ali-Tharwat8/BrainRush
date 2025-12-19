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

export const PartyUncheckedUpdateManyWithoutQuizPackInputSchema: z.ZodType<Prisma.PartyUncheckedUpdateManyWithoutQuizPackInput> = z.strictObject({
  roomCode: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  type: z.union([ z.lazy(() => PartyTypeSchema), z.lazy(() => EnumPartyTypeFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  gameType: z.union([ z.lazy(() => GameTypeSchema), z.lazy(() => EnumGameTypeFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.lazy(() => PartyStatusSchema), z.lazy(() => EnumPartyStatusFieldUpdateOperationsInputSchema) ]).optional(),
  creatorId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
});

export default PartyUncheckedUpdateManyWithoutQuizPackInputSchema;
