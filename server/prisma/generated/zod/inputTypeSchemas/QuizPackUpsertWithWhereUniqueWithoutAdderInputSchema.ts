import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';
import { QuizPackUpdateWithoutAdderInputSchema } from './QuizPackUpdateWithoutAdderInputSchema';
import { QuizPackUncheckedUpdateWithoutAdderInputSchema } from './QuizPackUncheckedUpdateWithoutAdderInputSchema';
import { QuizPackCreateWithoutAdderInputSchema } from './QuizPackCreateWithoutAdderInputSchema';
import { QuizPackUncheckedCreateWithoutAdderInputSchema } from './QuizPackUncheckedCreateWithoutAdderInputSchema';

export const QuizPackUpsertWithWhereUniqueWithoutAdderInputSchema: z.ZodType<Prisma.QuizPackUpsertWithWhereUniqueWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => QuizPackWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => QuizPackUpdateWithoutAdderInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutAdderInputSchema) ]),
  create: z.union([ z.lazy(() => QuizPackCreateWithoutAdderInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutAdderInputSchema) ]),
});

export default QuizPackUpsertWithWhereUniqueWithoutAdderInputSchema;
