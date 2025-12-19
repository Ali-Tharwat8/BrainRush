import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizQuestionWhereUniqueInputSchema } from './QuizQuestionWhereUniqueInputSchema';
import { QuizQuestionUpdateWithoutPackInputSchema } from './QuizQuestionUpdateWithoutPackInputSchema';
import { QuizQuestionUncheckedUpdateWithoutPackInputSchema } from './QuizQuestionUncheckedUpdateWithoutPackInputSchema';
import { QuizQuestionCreateWithoutPackInputSchema } from './QuizQuestionCreateWithoutPackInputSchema';
import { QuizQuestionUncheckedCreateWithoutPackInputSchema } from './QuizQuestionUncheckedCreateWithoutPackInputSchema';

export const QuizQuestionUpsertWithWhereUniqueWithoutPackInputSchema: z.ZodType<Prisma.QuizQuestionUpsertWithWhereUniqueWithoutPackInput> = z.strictObject({
  where: z.lazy(() => QuizQuestionWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => QuizQuestionUpdateWithoutPackInputSchema), z.lazy(() => QuizQuestionUncheckedUpdateWithoutPackInputSchema) ]),
  create: z.union([ z.lazy(() => QuizQuestionCreateWithoutPackInputSchema), z.lazy(() => QuizQuestionUncheckedCreateWithoutPackInputSchema) ]),
});

export default QuizQuestionUpsertWithWhereUniqueWithoutPackInputSchema;
