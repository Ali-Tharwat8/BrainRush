import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const AccessoryCountOrderByAggregateInputSchema: z.ZodType<Prisma.AccessoryCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  price: z.lazy(() => SortOrderSchema).optional(),
  framePhoto: z.lazy(() => SortOrderSchema).optional(),
  backgroundPhoto: z.lazy(() => SortOrderSchema).optional(),
  fontType: z.lazy(() => SortOrderSchema).optional(),
  fontColor: z.lazy(() => SortOrderSchema).optional(),
  adderId: z.lazy(() => SortOrderSchema).optional(),
});

export default AccessoryCountOrderByAggregateInputSchema;
