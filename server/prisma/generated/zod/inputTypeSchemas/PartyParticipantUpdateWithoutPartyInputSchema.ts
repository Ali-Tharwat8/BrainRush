import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { BoolFieldUpdateOperationsInputSchema } from './BoolFieldUpdateOperationsInputSchema';
import { IntFieldUpdateOperationsInputSchema } from './IntFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { UserUpdateOneRequiredWithoutParticipatedPartiesNestedInputSchema } from './UserUpdateOneRequiredWithoutParticipatedPartiesNestedInputSchema';

export const PartyParticipantUpdateWithoutPartyInputSchema: z.ZodType<Prisma.PartyParticipantUpdateWithoutPartyInput> = z.strictObject({
  isHost: z.union([ z.boolean(),z.lazy(() => BoolFieldUpdateOperationsInputSchema) ]).optional(),
  score: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  joinedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutParticipatedPartiesNestedInputSchema).optional(),
});

export default PartyParticipantUpdateWithoutPartyInputSchema;
