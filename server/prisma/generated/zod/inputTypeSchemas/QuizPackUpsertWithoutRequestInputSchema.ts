import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackUpdateWithoutRequestInputSchema } from './QuizPackUpdateWithoutRequestInputSchema';
import { QuizPackUncheckedUpdateWithoutRequestInputSchema } from './QuizPackUncheckedUpdateWithoutRequestInputSchema';
import { QuizPackCreateWithoutRequestInputSchema } from './QuizPackCreateWithoutRequestInputSchema';
import { QuizPackUncheckedCreateWithoutRequestInputSchema } from './QuizPackUncheckedCreateWithoutRequestInputSchema';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';

export const QuizPackUpsertWithoutRequestInputSchema: z.ZodType<Prisma.QuizPackUpsertWithoutRequestInput> = z.strictObject({
  update: z.union([ z.lazy(() => QuizPackUpdateWithoutRequestInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutRequestInputSchema) ]),
  create: z.union([ z.lazy(() => QuizPackCreateWithoutRequestInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutRequestInputSchema) ]),
  where: z.lazy(() => QuizPackWhereInputSchema).optional(),
});

export default QuizPackUpsertWithoutRequestInputSchema;
