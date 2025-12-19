import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { WordWhereInputSchema } from '../inputTypeSchemas/WordWhereInputSchema'
import { WordOrderByWithRelationInputSchema } from '../inputTypeSchemas/WordOrderByWithRelationInputSchema'
import { WordWhereUniqueInputSchema } from '../inputTypeSchemas/WordWhereUniqueInputSchema'

export const WordAggregateArgsSchema: z.ZodType<Prisma.WordAggregateArgs> = z.object({
  where: WordWhereInputSchema.optional(), 
  orderBy: z.union([ WordOrderByWithRelationInputSchema.array(), WordOrderByWithRelationInputSchema ]).optional(),
  cursor: WordWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default WordAggregateArgsSchema;
