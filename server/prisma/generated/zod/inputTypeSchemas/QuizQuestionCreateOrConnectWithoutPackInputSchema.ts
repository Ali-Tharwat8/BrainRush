import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizQuestionWhereUniqueInputSchema } from './QuizQuestionWhereUniqueInputSchema';
import { QuizQuestionCreateWithoutPackInputSchema } from './QuizQuestionCreateWithoutPackInputSchema';
import { QuizQuestionUncheckedCreateWithoutPackInputSchema } from './QuizQuestionUncheckedCreateWithoutPackInputSchema';

export const QuizQuestionCreateOrConnectWithoutPackInputSchema: z.ZodType<Prisma.QuizQuestionCreateOrConnectWithoutPackInput> = z.strictObject({
  where: z.lazy(() => QuizQuestionWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => QuizQuestionCreateWithoutPackInputSchema), z.lazy(() => QuizQuestionUncheckedCreateWithoutPackInputSchema) ]),
});

export default QuizQuestionCreateOrConnectWithoutPackInputSchema;
