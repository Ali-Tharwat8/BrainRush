import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const AccessoryOrderByRelationAggregateInputSchema: z.ZodType<Prisma.AccessoryOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export default AccessoryOrderByRelationAggregateInputSchema;
