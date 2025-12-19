import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionWhereInputSchema } from '../inputTypeSchemas/QuizQuestionWhereInputSchema'
import { QuizQuestionOrderByWithAggregationInputSchema } from '../inputTypeSchemas/QuizQuestionOrderByWithAggregationInputSchema'
import { QuizQuestionScalarFieldEnumSchema } from '../inputTypeSchemas/QuizQuestionScalarFieldEnumSchema'
import { QuizQuestionScalarWhereWithAggregatesInputSchema } from '../inputTypeSchemas/QuizQuestionScalarWhereWithAggregatesInputSchema'

export const QuizQuestionGroupByArgsSchema: z.ZodType<Prisma.QuizQuestionGroupByArgs> = z.object({
  where: QuizQuestionWhereInputSchema.optional(), 
  orderBy: z.union([ QuizQuestionOrderByWithAggregationInputSchema.array(), QuizQuestionOrderByWithAggregationInputSchema ]).optional(),
  by: QuizQuestionScalarFieldEnumSchema.array(), 
  having: QuizQuestionScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default QuizQuestionGroupByArgsSchema;
