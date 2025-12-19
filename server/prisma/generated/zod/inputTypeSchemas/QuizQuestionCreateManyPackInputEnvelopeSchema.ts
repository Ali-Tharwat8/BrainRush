import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizQuestionCreateManyPackInputSchema } from './QuizQuestionCreateManyPackInputSchema';

export const QuizQuestionCreateManyPackInputEnvelopeSchema: z.ZodType<Prisma.QuizQuestionCreateManyPackInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => QuizQuestionCreateManyPackInputSchema), z.lazy(() => QuizQuestionCreateManyPackInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default QuizQuestionCreateManyPackInputEnvelopeSchema;
