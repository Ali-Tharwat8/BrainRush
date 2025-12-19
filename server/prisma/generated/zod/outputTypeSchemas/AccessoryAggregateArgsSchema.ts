import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AccessoryWhereInputSchema } from '../inputTypeSchemas/AccessoryWhereInputSchema'
import { AccessoryOrderByWithRelationInputSchema } from '../inputTypeSchemas/AccessoryOrderByWithRelationInputSchema'
import { AccessoryWhereUniqueInputSchema } from '../inputTypeSchemas/AccessoryWhereUniqueInputSchema'

export const AccessoryAggregateArgsSchema: z.ZodType<Prisma.AccessoryAggregateArgs> = z.object({
  where: AccessoryWhereInputSchema.optional(), 
  orderBy: z.union([ AccessoryOrderByWithRelationInputSchema.array(), AccessoryOrderByWithRelationInputSchema ]).optional(),
  cursor: AccessoryWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default AccessoryAggregateArgsSchema;
