import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackWhereInputSchema } from '../inputTypeSchemas/QuizPackWhereInputSchema'

export const QuizPackDeleteManyArgsSchema: z.ZodType<Prisma.QuizPackDeleteManyArgs> = z.object({
  where: QuizPackWhereInputSchema.optional(), 
}).strict();

export default QuizPackDeleteManyArgsSchema;
