import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const PrivateMessageOrderByRelationAggregateInputSchema: z.ZodType<Prisma.PrivateMessageOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export default PrivateMessageOrderByRelationAggregateInputSchema;
