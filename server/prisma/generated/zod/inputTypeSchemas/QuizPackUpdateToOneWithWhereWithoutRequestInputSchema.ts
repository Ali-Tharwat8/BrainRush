import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';
import { QuizPackUpdateWithoutRequestInputSchema } from './QuizPackUpdateWithoutRequestInputSchema';
import { QuizPackUncheckedUpdateWithoutRequestInputSchema } from './QuizPackUncheckedUpdateWithoutRequestInputSchema';

export const QuizPackUpdateToOneWithWhereWithoutRequestInputSchema: z.ZodType<Prisma.QuizPackUpdateToOneWithWhereWithoutRequestInput> = z.strictObject({
  where: z.lazy(() => QuizPackWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => QuizPackUpdateWithoutRequestInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutRequestInputSchema) ]),
});

export default QuizPackUpdateToOneWithWhereWithoutRequestInputSchema;
