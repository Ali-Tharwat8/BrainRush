import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { QuizQuestionOrderByRelationAggregateInputSchema } from './QuizQuestionOrderByRelationAggregateInputSchema';
import { PartyOrderByRelationAggregateInputSchema } from './PartyOrderByRelationAggregateInputSchema';
import { RequestOrderByWithRelationInputSchema } from './RequestOrderByWithRelationInputSchema';
import { UserOrderByWithRelationInputSchema } from './UserOrderByWithRelationInputSchema';

export const QuizPackOrderByWithRelationInputSchema: z.ZodType<Prisma.QuizPackOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  coverUrl: z.lazy(() => SortOrderSchema).optional(),
  description: z.lazy(() => SortOrderSchema).optional(),
  publishStatus: z.lazy(() => SortOrderSchema).optional(),
  creationDate: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  playCount: z.lazy(() => SortOrderSchema).optional(),
  adderId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  questions: z.lazy(() => QuizQuestionOrderByRelationAggregateInputSchema).optional(),
  parties: z.lazy(() => PartyOrderByRelationAggregateInputSchema).optional(),
  request: z.lazy(() => RequestOrderByWithRelationInputSchema).optional(),
  adder: z.lazy(() => UserOrderByWithRelationInputSchema).optional(),
});

export default QuizPackOrderByWithRelationInputSchema;
