import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AccessoryUpdateManyMutationInputSchema } from '../inputTypeSchemas/AccessoryUpdateManyMutationInputSchema'
import { AccessoryUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/AccessoryUncheckedUpdateManyInputSchema'
import { AccessoryWhereInputSchema } from '../inputTypeSchemas/AccessoryWhereInputSchema'

export const AccessoryUpdateManyArgsSchema: z.ZodType<Prisma.AccessoryUpdateManyArgs> = z.object({
  data: z.union([ AccessoryUpdateManyMutationInputSchema, AccessoryUncheckedUpdateManyInputSchema ]),
  where: AccessoryWhereInputSchema.optional(), 
}).strict();

export default AccessoryUpdateManyArgsSchema;
