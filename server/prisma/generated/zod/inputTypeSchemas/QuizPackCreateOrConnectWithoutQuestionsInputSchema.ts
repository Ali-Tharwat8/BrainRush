import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';
import { QuizPackCreateWithoutQuestionsInputSchema } from './QuizPackCreateWithoutQuestionsInputSchema';
import { QuizPackUncheckedCreateWithoutQuestionsInputSchema } from './QuizPackUncheckedCreateWithoutQuestionsInputSchema';

export const QuizPackCreateOrConnectWithoutQuestionsInputSchema: z.ZodType<Prisma.QuizPackCreateOrConnectWithoutQuestionsInput> = z.strictObject({
  where: z.lazy(() => QuizPackWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => QuizPackCreateWithoutQuestionsInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutQuestionsInputSchema) ]),
});

export default QuizPackCreateOrConnectWithoutQuestionsInputSchema;
