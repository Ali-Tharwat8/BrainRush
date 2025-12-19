import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackCreateWithoutQuestionsInputSchema } from './QuizPackCreateWithoutQuestionsInputSchema';
import { QuizPackUncheckedCreateWithoutQuestionsInputSchema } from './QuizPackUncheckedCreateWithoutQuestionsInputSchema';
import { QuizPackCreateOrConnectWithoutQuestionsInputSchema } from './QuizPackCreateOrConnectWithoutQuestionsInputSchema';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';

export const QuizPackCreateNestedOneWithoutQuestionsInputSchema: z.ZodType<Prisma.QuizPackCreateNestedOneWithoutQuestionsInput> = z.strictObject({
  create: z.union([ z.lazy(() => QuizPackCreateWithoutQuestionsInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutQuestionsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => QuizPackCreateOrConnectWithoutQuestionsInputSchema).optional(),
  connect: z.lazy(() => QuizPackWhereUniqueInputSchema).optional(),
});

export default QuizPackCreateNestedOneWithoutQuestionsInputSchema;
