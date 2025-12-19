import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackWhereInputSchema } from '../inputTypeSchemas/QuizPackWhereInputSchema'
import { QuizPackOrderByWithRelationInputSchema } from '../inputTypeSchemas/QuizPackOrderByWithRelationInputSchema'
import { QuizPackWhereUniqueInputSchema } from '../inputTypeSchemas/QuizPackWhereUniqueInputSchema'

export const QuizPackAggregateArgsSchema: z.ZodType<Prisma.QuizPackAggregateArgs> = z.object({
  where: QuizPackWhereInputSchema.optional(), 
  orderBy: z.union([ QuizPackOrderByWithRelationInputSchema.array(), QuizPackOrderByWithRelationInputSchema ]).optional(),
  cursor: QuizPackWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export default QuizPackAggregateArgsSchema;
