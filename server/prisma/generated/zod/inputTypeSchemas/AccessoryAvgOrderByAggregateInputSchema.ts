import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const AccessoryAvgOrderByAggregateInputSchema: z.ZodType<Prisma.AccessoryAvgOrderByAggregateInput> = z.strictObject({
  price: z.lazy(() => SortOrderSchema).optional(),
});

export default AccessoryAvgOrderByAggregateInputSchema;
