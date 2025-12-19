import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateManyQuizPackInputSchema } from './PartyCreateManyQuizPackInputSchema';

export const PartyCreateManyQuizPackInputEnvelopeSchema: z.ZodType<Prisma.PartyCreateManyQuizPackInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => PartyCreateManyQuizPackInputSchema), z.lazy(() => PartyCreateManyQuizPackInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default PartyCreateManyQuizPackInputEnvelopeSchema;
