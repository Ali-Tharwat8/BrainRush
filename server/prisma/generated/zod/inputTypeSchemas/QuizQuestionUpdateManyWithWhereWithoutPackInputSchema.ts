import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizQuestionScalarWhereInputSchema } from './QuizQuestionScalarWhereInputSchema';
import { QuizQuestionUpdateManyMutationInputSchema } from './QuizQuestionUpdateManyMutationInputSchema';
import { QuizQuestionUncheckedUpdateManyWithoutPackInputSchema } from './QuizQuestionUncheckedUpdateManyWithoutPackInputSchema';

export const QuizQuestionUpdateManyWithWhereWithoutPackInputSchema: z.ZodType<Prisma.QuizQuestionUpdateManyWithWhereWithoutPackInput> = z.strictObject({
  where: z.lazy(() => QuizQuestionScalarWhereInputSchema),
  data: z.union([ z.lazy(() => QuizQuestionUpdateManyMutationInputSchema), z.lazy(() => QuizQuestionUncheckedUpdateManyWithoutPackInputSchema) ]),
});

export default QuizQuestionUpdateManyWithWhereWithoutPackInputSchema;
