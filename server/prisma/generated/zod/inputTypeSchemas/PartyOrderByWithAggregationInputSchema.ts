import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { PartyCountOrderByAggregateInputSchema } from './PartyCountOrderByAggregateInputSchema';
import { PartyMaxOrderByAggregateInputSchema } from './PartyMaxOrderByAggregateInputSchema';
import { PartyMinOrderByAggregateInputSchema } from './PartyMinOrderByAggregateInputSchema';

export const PartyOrderByWithAggregationInputSchema: z.ZodType<Prisma.PartyOrderByWithAggregationInput> = z.strictObject({
  roomCode: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  type: z.lazy(() => SortOrderSchema).optional(),
  creationDate: z.lazy(() => SortOrderSchema).optional(),
  gameType: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  quizPackId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  creatorId: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => PartyCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => PartyMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => PartyMinOrderByAggregateInputSchema).optional(),
});

export default PartyOrderByWithAggregationInputSchema;
