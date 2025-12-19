import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizQuestionWhereUniqueInputSchema } from './QuizQuestionWhereUniqueInputSchema';
import { QuizQuestionUpdateWithoutPackInputSchema } from './QuizQuestionUpdateWithoutPackInputSchema';
import { QuizQuestionUncheckedUpdateWithoutPackInputSchema } from './QuizQuestionUncheckedUpdateWithoutPackInputSchema';

export const QuizQuestionUpdateWithWhereUniqueWithoutPackInputSchema: z.ZodType<Prisma.QuizQuestionUpdateWithWhereUniqueWithoutPackInput> = z.strictObject({
  where: z.lazy(() => QuizQuestionWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => QuizQuestionUpdateWithoutPackInputSchema), z.lazy(() => QuizQuestionUncheckedUpdateWithoutPackInputSchema) ]),
});

export default QuizQuestionUpdateWithWhereUniqueWithoutPackInputSchema;
