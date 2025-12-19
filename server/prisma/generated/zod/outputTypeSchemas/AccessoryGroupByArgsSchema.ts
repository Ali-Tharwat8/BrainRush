import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AccessoryWhereInputSchema } from '../inputTypeSchemas/AccessoryWhereInputSchema'
import { AccessoryOrderByWithAggregationInputSchema } from '../inputTypeSchemas/AccessoryOrderByWithAggregationInputSchema'
import { AccessoryScalarFieldEnumSchema } from '../inputTypeSchemas/AccessoryScalarFieldEnumSchema'
import { AccessoryScalarWhereWithAggregatesInputSchema } from '../inputTypeSchemas/AccessoryScalarWhereWithAggregatesInputSchema'

export const AccessoryGroupByArgsSchema: z.ZodType<Prisma.AccessoryGroupByArgs> = z.object({
  where: AccessoryWhereInputSchema.optional(), 
  orderBy: z.union([ AccessoryOrderByWithAggregationInputSchema.array(), AccessoryOrderByWithAggregationInputSchema ]).optional(),
  by: AccessoryScalarFieldEnumSchema.array(), 
  having: AccessoryScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default AccessoryGroupByArgsSchema;
