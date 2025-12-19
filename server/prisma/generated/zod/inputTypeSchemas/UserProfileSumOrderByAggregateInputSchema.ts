import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const UserProfileSumOrderByAggregateInputSchema: z.ZodType<Prisma.UserProfileSumOrderByAggregateInput> = z.strictObject({
  hungScore: z.lazy(() => SortOrderSchema).optional(),
  questionScore: z.lazy(() => SortOrderSchema).optional(),
  coins: z.lazy(() => SortOrderSchema).optional(),
});

export default UserProfileSumOrderByAggregateInputSchema;
