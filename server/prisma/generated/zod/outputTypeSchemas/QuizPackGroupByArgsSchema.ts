import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackWhereInputSchema } from '../inputTypeSchemas/QuizPackWhereInputSchema'
import { QuizPackOrderByWithAggregationInputSchema } from '../inputTypeSchemas/QuizPackOrderByWithAggregationInputSchema'
import { QuizPackScalarFieldEnumSchema } from '../inputTypeSchemas/QuizPackScalarFieldEnumSchema'
import { QuizPackScalarWhereWithAggregatesInputSchema } from '../inputTypeSchemas/QuizPackScalarWhereWithAggregatesInputSchema'

export const QuizPackGroupByArgsSchema: z.ZodType<Prisma.QuizPackGroupByArgs> = z.object({
  where: QuizPackWhereInputSchema.optional(), 
  orderBy: z.union([ QuizPackOrderByWithAggregationInputSchema.array(), QuizPackOrderByWithAggregationInputSchema ]).optional(),
  by: QuizPackScalarFieldEnumSchema.array(), 
  having: QuizPackScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default QuizPackGroupByArgsSchema;
