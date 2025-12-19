import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereInputSchema } from './AccessoryWhereInputSchema';
import { IntFilterSchema } from './IntFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { UserNullableRelationFilterSchema } from './UserNullableRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserListRelationFilterSchema } from './UserListRelationFilterSchema';

export const AccessoryWhereUniqueInputSchema: z.ZodType<Prisma.AccessoryWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    name: z.string(),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    name: z.string(),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  name: z.string().optional(),
  AND: z.union([ z.lazy(() => AccessoryWhereInputSchema), z.lazy(() => AccessoryWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => AccessoryWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => AccessoryWhereInputSchema), z.lazy(() => AccessoryWhereInputSchema).array() ]).optional(),
  price: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  framePhoto: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  backgroundPhoto: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  fontType: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  fontColor: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  adderId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  adder: z.union([ z.lazy(() => UserNullableRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional().nullable(),
  owners: z.lazy(() => UserListRelationFilterSchema).optional(),
  equippers: z.lazy(() => UserListRelationFilterSchema).optional(),
}));

export default AccessoryWhereUniqueInputSchema;
