import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';
import { QuizPackCreateWithoutPartiesInputSchema } from './QuizPackCreateWithoutPartiesInputSchema';
import { QuizPackUncheckedCreateWithoutPartiesInputSchema } from './QuizPackUncheckedCreateWithoutPartiesInputSchema';

export const QuizPackCreateOrConnectWithoutPartiesInputSchema: z.ZodType<Prisma.QuizPackCreateOrConnectWithoutPartiesInput> = z.strictObject({
  where: z.lazy(() => QuizPackWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => QuizPackCreateWithoutPartiesInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutPartiesInputSchema) ]),
});

export default QuizPackCreateOrConnectWithoutPartiesInputSchema;
