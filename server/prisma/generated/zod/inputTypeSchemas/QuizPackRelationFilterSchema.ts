import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';

export const QuizPackRelationFilterSchema: z.ZodType<Prisma.QuizPackRelationFilter> = z.strictObject({
  is: z.lazy(() => QuizPackWhereInputSchema).optional(),
  isNot: z.lazy(() => QuizPackWhereInputSchema).optional(),
});

export default QuizPackRelationFilterSchema;
