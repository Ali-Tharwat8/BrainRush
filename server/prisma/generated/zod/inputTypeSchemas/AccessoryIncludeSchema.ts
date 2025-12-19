import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { UserFindManyArgsSchema } from "../outputTypeSchemas/UserFindManyArgsSchema"
import { AccessoryCountOutputTypeArgsSchema } from "../outputTypeSchemas/AccessoryCountOutputTypeArgsSchema"

export const AccessoryIncludeSchema: z.ZodType<Prisma.AccessoryInclude> = z.object({
  adder: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  owners: z.union([z.boolean(),z.lazy(() => UserFindManyArgsSchema)]).optional(),
  equippers: z.union([z.boolean(),z.lazy(() => UserFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => AccessoryCountOutputTypeArgsSchema)]).optional(),
}).strict();

export default AccessoryIncludeSchema;
