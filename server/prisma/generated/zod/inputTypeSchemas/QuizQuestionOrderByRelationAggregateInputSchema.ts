import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const QuizQuestionOrderByRelationAggregateInputSchema: z.ZodType<Prisma.QuizQuestionOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export default QuizQuestionOrderByRelationAggregateInputSchema;
