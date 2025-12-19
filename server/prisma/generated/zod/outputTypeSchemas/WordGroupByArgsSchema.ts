import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { WordWhereInputSchema } from '../inputTypeSchemas/WordWhereInputSchema'
import { WordOrderByWithAggregationInputSchema } from '../inputTypeSchemas/WordOrderByWithAggregationInputSchema'
import { WordScalarFieldEnumSchema } from '../inputTypeSchemas/WordScalarFieldEnumSchema'
import { WordScalarWhereWithAggregatesInputSchema } from '../inputTypeSchemas/WordScalarWhereWithAggregatesInputSchema'

export const WordGroupByArgsSchema: z.ZodType<Prisma.WordGroupByArgs> = z.object({
  where: WordWhereInputSchema.optional(), 
  orderBy: z.union([ WordOrderByWithAggregationInputSchema.array(), WordOrderByWithAggregationInputSchema ]).optional(),
  by: WordScalarFieldEnumSchema.array(), 
  having: WordScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default WordGroupByArgsSchema;
