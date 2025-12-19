import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { UserFindManyArgsSchema } from "../outputTypeSchemas/UserFindManyArgsSchema"
import { AccessoryCountOutputTypeArgsSchema } from "../outputTypeSchemas/AccessoryCountOutputTypeArgsSchema"

export const AccessorySelectSchema: z.ZodType<Prisma.AccessorySelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  price: z.boolean().optional(),
  framePhoto: z.boolean().optional(),
  backgroundPhoto: z.boolean().optional(),
  fontType: z.boolean().optional(),
  fontColor: z.boolean().optional(),
  adderId: z.boolean().optional(),
  adder: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  owners: z.union([z.boolean(),z.lazy(() => UserFindManyArgsSchema)]).optional(),
  equippers: z.union([z.boolean(),z.lazy(() => UserFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => AccessoryCountOutputTypeArgsSchema)]).optional(),
}).strict()

export default AccessorySelectSchema;
