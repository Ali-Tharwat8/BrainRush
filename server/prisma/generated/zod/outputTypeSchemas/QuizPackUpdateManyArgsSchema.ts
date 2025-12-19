import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackUpdateManyMutationInputSchema } from '../inputTypeSchemas/QuizPackUpdateManyMutationInputSchema'
import { QuizPackUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/QuizPackUncheckedUpdateManyInputSchema'
import { QuizPackWhereInputSchema } from '../inputTypeSchemas/QuizPackWhereInputSchema'

export const QuizPackUpdateManyArgsSchema: z.ZodType<Prisma.QuizPackUpdateManyArgs> = z.object({
  data: z.union([ QuizPackUpdateManyMutationInputSchema, QuizPackUncheckedUpdateManyInputSchema ]),
  where: QuizPackWhereInputSchema.optional(), 
}).strict();

export default QuizPackUpdateManyArgsSchema;
