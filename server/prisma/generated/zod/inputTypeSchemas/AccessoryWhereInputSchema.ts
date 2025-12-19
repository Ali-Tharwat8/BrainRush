import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { IntFilterSchema } from './IntFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { UserNullableRelationFilterSchema } from './UserNullableRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserListRelationFilterSchema } from './UserListRelationFilterSchema';

export const AccessoryWhereInputSchema: z.ZodType<Prisma.AccessoryWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => AccessoryWhereInputSchema), z.lazy(() => AccessoryWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => AccessoryWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => AccessoryWhereInputSchema), z.lazy(() => AccessoryWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  price: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  framePhoto: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  backgroundPhoto: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  fontType: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  fontColor: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  adderId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  adder: z.union([ z.lazy(() => UserNullableRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional().nullable(),
  owners: z.lazy(() => UserListRelationFilterSchema).optional(),
  equippers: z.lazy(() => UserListRelationFilterSchema).optional(),
});

export default AccessoryWhereInputSchema;
