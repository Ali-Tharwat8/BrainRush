import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackCreateManyAdderInputSchema } from './QuizPackCreateManyAdderInputSchema';

export const QuizPackCreateManyAdderInputEnvelopeSchema: z.ZodType<Prisma.QuizPackCreateManyAdderInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => QuizPackCreateManyAdderInputSchema), z.lazy(() => QuizPackCreateManyAdderInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default QuizPackCreateManyAdderInputEnvelopeSchema;
