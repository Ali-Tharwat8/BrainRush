import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';
import { QuizPackUpdateWithoutAdderInputSchema } from './QuizPackUpdateWithoutAdderInputSchema';
import { QuizPackUncheckedUpdateWithoutAdderInputSchema } from './QuizPackUncheckedUpdateWithoutAdderInputSchema';

export const QuizPackUpdateWithWhereUniqueWithoutAdderInputSchema: z.ZodType<Prisma.QuizPackUpdateWithWhereUniqueWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => QuizPackWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => QuizPackUpdateWithoutAdderInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutAdderInputSchema) ]),
});

export default QuizPackUpdateWithWhereUniqueWithoutAdderInputSchema;
