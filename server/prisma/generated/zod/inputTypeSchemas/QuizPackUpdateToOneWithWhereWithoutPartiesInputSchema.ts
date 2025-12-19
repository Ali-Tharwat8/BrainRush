import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';
import { QuizPackUpdateWithoutPartiesInputSchema } from './QuizPackUpdateWithoutPartiesInputSchema';
import { QuizPackUncheckedUpdateWithoutPartiesInputSchema } from './QuizPackUncheckedUpdateWithoutPartiesInputSchema';

export const QuizPackUpdateToOneWithWhereWithoutPartiesInputSchema: z.ZodType<Prisma.QuizPackUpdateToOneWithWhereWithoutPartiesInput> = z.strictObject({
  where: z.lazy(() => QuizPackWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => QuizPackUpdateWithoutPartiesInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutPartiesInputSchema) ]),
});

export default QuizPackUpdateToOneWithWhereWithoutPartiesInputSchema;
