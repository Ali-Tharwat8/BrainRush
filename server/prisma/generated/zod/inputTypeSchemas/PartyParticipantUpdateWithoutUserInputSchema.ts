import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { BoolFieldUpdateOperationsInputSchema } from './BoolFieldUpdateOperationsInputSchema';
import { IntFieldUpdateOperationsInputSchema } from './IntFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { PartyUpdateOneRequiredWithoutParticipantsNestedInputSchema } from './PartyUpdateOneRequiredWithoutParticipantsNestedInputSchema';

export const PartyParticipantUpdateWithoutUserInputSchema: z.ZodType<Prisma.PartyParticipantUpdateWithoutUserInput> = z.strictObject({
  isHost: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  score: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  joinedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  party: z.lazy(() => PartyUpdateOneRequiredWithoutParticipantsNestedInputSchema).optional(),
});

export default PartyParticipantUpdateWithoutUserInputSchema;
