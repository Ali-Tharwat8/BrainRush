import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyTypeSchema } from './PartyTypeSchema';

export const EnumPartyTypeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.EnumPartyTypeFieldUpdateOperationsInput> = z.strictObject({
  set: z.lazy(() => PartyTypeSchema).optional(),
});

export default EnumPartyTypeFieldUpdateOperationsInputSchema;
