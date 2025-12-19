import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { WordWhereInputSchema } from './WordWhereInputSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { UserNullableRelationFilterSchema } from './UserNullableRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const WordWhereUniqueInputSchema: z.ZodType<Prisma.WordWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    text: z.string(),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    text: z.string(),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  text: z.string().optional(),
  AND: z.union([ z.lazy(() => WordWhereInputSchema), z.lazy(() => WordWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => WordWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => WordWhereInputSchema), z.lazy(() => WordWhereInputSchema).array() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  addedById: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  addedBy: z.union([ z.lazy(() => UserNullableRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional().nullable(),
}));

export default WordWhereUniqueInputSchema;
