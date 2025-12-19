import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyStatusSchema } from './PartyStatusSchema';

export const EnumPartyStatusFieldUpdateOperationsInputSchema: z.ZodType<Prisma.EnumPartyStatusFieldUpdateOperationsInput> = z.strictObject({
  set: z.lazy(() => PartyStatusSchema).optional(),
});

export default EnumPartyStatusFieldUpdateOperationsInputSchema;
