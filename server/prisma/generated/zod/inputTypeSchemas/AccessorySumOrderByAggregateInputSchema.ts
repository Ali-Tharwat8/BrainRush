import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const AccessorySumOrderByAggregateInputSchema: z.ZodType<Prisma.AccessorySumOrderByAggregateInput> = z.strictObject({
  price: z.lazy(() => SortOrderSchema).optional(),
});

export default AccessorySumOrderByAggregateInputSchema;
