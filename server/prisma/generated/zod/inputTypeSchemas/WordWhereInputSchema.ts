import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { UserNullableRelationFilterSchema } from './UserNullableRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const WordWhereInputSchema: z.ZodType<Prisma.WordWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => WordWhereInputSchema), z.lazy(() => WordWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => WordWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WordWhereInputSchema), z.lazy(() => WordWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  addedById: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  addedBy: z.union([ z.lazy(() => UserNullableRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional().nullable(),
});

export default WordWhereInputSchema;
