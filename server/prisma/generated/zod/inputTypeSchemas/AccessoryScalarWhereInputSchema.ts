import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { IntFilterSchema } from './IntFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';

export const AccessoryScalarWhereInputSchema: z.ZodType<Prisma.AccessoryScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => AccessoryScalarWhereInputSchema), z.lazy(() => AccessoryScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => AccessoryScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => AccessoryScalarWhereInputSchema), z.lazy(() => AccessoryScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  price: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  framePhoto: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  backgroundPhoto: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  fontType: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  fontColor: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  adderId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
});

export default AccessoryScalarWhereInputSchema;
