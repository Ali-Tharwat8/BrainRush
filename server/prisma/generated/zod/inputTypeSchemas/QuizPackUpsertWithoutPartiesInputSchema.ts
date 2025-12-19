import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackUpdateWithoutPartiesInputSchema } from './QuizPackUpdateWithoutPartiesInputSchema';
import { QuizPackUncheckedUpdateWithoutPartiesInputSchema } from './QuizPackUncheckedUpdateWithoutPartiesInputSchema';
import { QuizPackCreateWithoutPartiesInputSchema } from './QuizPackCreateWithoutPartiesInputSchema';
import { QuizPackUncheckedCreateWithoutPartiesInputSchema } from './QuizPackUncheckedCreateWithoutPartiesInputSchema';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';

export const QuizPackUpsertWithoutPartiesInputSchema: z.ZodType<Prisma.QuizPackUpsertWithoutPartiesInput> = z.strictObject({
  update: z.union([ z.lazy(() => QuizPackUpdateWithoutPartiesInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutPartiesInputSchema) ]),
  create: z.union([ z.lazy(() => QuizPackCreateWithoutPartiesInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutPartiesInputSchema) ]),
  where: z.lazy(() => QuizPackWhereInputSchema).optional(),
});

export default QuizPackUpsertWithoutPartiesInputSchema;
