import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateManyCreatorInputSchema } from './PartyCreateManyCreatorInputSchema';

export const PartyCreateManyCreatorInputEnvelopeSchema: z.ZodType<Prisma.PartyCreateManyCreatorInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => PartyCreateManyCreatorInputSchema), z.lazy(() => PartyCreateManyCreatorInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default PartyCreateManyCreatorInputEnvelopeSchema;
