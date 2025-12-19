import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionWhereInputSchema } from '../inputTypeSchemas/QuizQuestionWhereInputSchema'
import { QuizQuestionOrderByWithRelationInputSchema } from '../inputTypeSchemas/QuizQuestionOrderByWithRelationInputSchema'
import { QuizQuestionWhereUniqueInputSchema } from '../inputTypeSchemas/QuizQuestionWhereUniqueInputSchema'

export const QuizQuestionAggregateArgsSchema: z.ZodType<Prisma.QuizQuestionAggregateArgs> = z.object({
  where: QuizQuestionWhereInputSchema.optional(), 
  orderBy: z.union([ QuizQuestionOrderByWithRelationInputSchema.array(), QuizQuestionOrderByWithRelationInputSchema ]).optional(),
  cursor: QuizQuestionWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default QuizQuestionAggregateArgsSchema;
