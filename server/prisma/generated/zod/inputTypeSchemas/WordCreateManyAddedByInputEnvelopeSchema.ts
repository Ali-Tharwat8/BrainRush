import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { WordCreateManyAddedByInputSchema } from './WordCreateManyAddedByInputSchema';

export const WordCreateManyAddedByInputEnvelopeSchema: z.ZodType<Prisma.WordCreateManyAddedByInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => WordCreateManyAddedByInputSchema), z.lazy(() => WordCreateManyAddedByInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default WordCreateManyAddedByInputEnvelopeSchema;
