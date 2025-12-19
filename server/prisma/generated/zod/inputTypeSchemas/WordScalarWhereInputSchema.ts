import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';

export const WordScalarWhereInputSchema: z.ZodType<Prisma.WordScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => WordScalarWhereInputSchema), z.lazy(() => WordScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => WordScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WordScalarWhereInputSchema), z.lazy(() => WordScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  addedById: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
});

export default WordScalarWhereInputSchema;
