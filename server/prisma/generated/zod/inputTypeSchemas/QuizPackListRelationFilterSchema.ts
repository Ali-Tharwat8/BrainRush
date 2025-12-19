import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';

export const QuizPackListRelationFilterSchema: z.ZodType<Prisma.QuizPackListRelationFilter> = z.strictObject({
  every: z.lazy(() => QuizPackWhereInputSchema).optional(),
  some: z.lazy(() => QuizPackWhereInputSchema).optional(),
  none: z.lazy(() => QuizPackWhereInputSchema).optional(),
});

export default QuizPackListRelationFilterSchema;
