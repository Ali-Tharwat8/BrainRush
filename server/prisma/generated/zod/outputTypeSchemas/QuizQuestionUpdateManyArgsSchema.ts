import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionUpdateManyMutationInputSchema } from '../inputTypeSchemas/QuizQuestionUpdateManyMutationInputSchema'
import { QuizQuestionUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/QuizQuestionUncheckedUpdateManyInputSchema'
import { QuizQuestionWhereInputSchema } from '../inputTypeSchemas/QuizQuestionWhereInputSchema'

export const QuizQuestionUpdateManyArgsSchema: z.ZodType<Prisma.QuizQuestionUpdateManyArgs> = z.object({
  data: z.union([ QuizQuestionUpdateManyMutationInputSchema, QuizQuestionUncheckedUpdateManyInputSchema ]),
  where: QuizQuestionWhereInputSchema.optional(), 
}).strict();

export default QuizQuestionUpdateManyArgsSchema;
