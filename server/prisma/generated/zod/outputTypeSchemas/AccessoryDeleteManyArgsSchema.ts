import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AccessoryWhereInputSchema } from '../inputTypeSchemas/AccessoryWhereInputSchema'

export const AccessoryDeleteManyArgsSchema: z.ZodType<Prisma.AccessoryDeleteManyArgs> = z.object({
  where: AccessoryWhereInputSchema.optional(), 
}).strict();

export default AccessoryDeleteManyArgsSchema;
