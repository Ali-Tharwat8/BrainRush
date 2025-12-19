import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const QuizPackOrderByRelationAggregateInputSchema: z.ZodType<Prisma.QuizPackOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export default QuizPackOrderByRelationAggregateInputSchema;
