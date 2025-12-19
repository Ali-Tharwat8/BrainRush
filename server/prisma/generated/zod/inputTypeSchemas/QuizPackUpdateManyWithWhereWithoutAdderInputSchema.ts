import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackScalarWhereInputSchema } from './QuizPackScalarWhereInputSchema';
import { QuizPackUpdateManyMutationInputSchema } from './QuizPackUpdateManyMutationInputSchema';
import { QuizPackUncheckedUpdateManyWithoutAdderInputSchema } from './QuizPackUncheckedUpdateManyWithoutAdderInputSchema';

export const QuizPackUpdateManyWithWhereWithoutAdderInputSchema: z.ZodType<Prisma.QuizPackUpdateManyWithWhereWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => QuizPackScalarWhereInputSchema),
  data: z.union([ z.lazy(() => QuizPackUpdateManyMutationInputSchema), z.lazy(() => QuizPackUncheckedUpdateManyWithoutAdderInputSchema) ]),
});

export default QuizPackUpdateManyWithWhereWithoutAdderInputSchema;
