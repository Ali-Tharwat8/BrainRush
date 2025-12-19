import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { AccessoryCountOrderByAggregateInputSchema } from './AccessoryCountOrderByAggregateInputSchema';
import { AccessoryAvgOrderByAggregateInputSchema } from './AccessoryAvgOrderByAggregateInputSchema';
import { AccessoryMaxOrderByAggregateInputSchema } from './AccessoryMaxOrderByAggregateInputSchema';
import { AccessoryMinOrderByAggregateInputSchema } from './AccessoryMinOrderByAggregateInputSchema';
import { AccessorySumOrderByAggregateInputSchema } from './AccessorySumOrderByAggregateInputSchema';

export const AccessoryOrderByWithAggregationInputSchema: z.ZodType<Prisma.AccessoryOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  price: z.lazy(() => SortOrderSchema).optional(),
  framePhoto: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  backgroundPhoto: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  fontType: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  fontColor: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  adderId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => AccessoryCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => AccessoryAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => AccessoryMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => AccessoryMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => AccessorySumOrderByAggregateInputSchema).optional(),
});

export default AccessoryOrderByWithAggregationInputSchema;
