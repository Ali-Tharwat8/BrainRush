import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';

export const QuizPackNullableRelationFilterSchema: z.ZodType<Prisma.QuizPackNullableRelationFilter> = z.strictObject({
  is: z.lazy(() => QuizPackWhereInputSchema).optional().nullable(),
  isNot: z.lazy(() => QuizPackWhereInputSchema).optional().nullable(),
});

export default QuizPackNullableRelationFilterSchema;
