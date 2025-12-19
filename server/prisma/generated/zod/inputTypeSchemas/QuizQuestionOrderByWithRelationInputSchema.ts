import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { QuizPackOrderByWithRelationInputSchema } from './QuizPackOrderByWithRelationInputSchema';

export const QuizQuestionOrderByWithRelationInputSchema: z.ZodType<Prisma.QuizQuestionOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  text: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  answer: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  packId: z.lazy(() => SortOrderSchema).optional(),
  pack: z.lazy(() => QuizPackOrderByWithRelationInputSchema).optional(),
});

export default QuizQuestionOrderByWithRelationInputSchema;
