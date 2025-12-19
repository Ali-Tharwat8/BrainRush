import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AccessoryIncludeSchema } from '../inputTypeSchemas/AccessoryIncludeSchema'
import { AccessoryCreateInputSchema } from '../inputTypeSchemas/AccessoryCreateInputSchema'
import { AccessoryUncheckedCreateInputSchema } from '../inputTypeSchemas/AccessoryUncheckedCreateInputSchema'
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { UserFindManyArgsSchema } from "../outputTypeSchemas/UserFindManyArgsSchema"
import { AccessoryCountOutputTypeArgsSchema } from "../outputTypeSchemas/AccessoryCountOutputTypeArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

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

export const AccessoryCreateArgsSchema: z.ZodType<Prisma.AccessoryCreateArgs> = z.object({
  select: AccessorySelectSchema.optional(),
  include: z.lazy(() => AccessoryIncludeSchema).optional(),
  data: z.union([ AccessoryCreateInputSchema, AccessoryUncheckedCreateInputSchema ]),
}).strict();

export default AccessoryCreateArgsSchema;
