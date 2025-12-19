import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';
import { QuizPackCreateWithoutAdderInputSchema } from './QuizPackCreateWithoutAdderInputSchema';
import { QuizPackUncheckedCreateWithoutAdderInputSchema } from './QuizPackUncheckedCreateWithoutAdderInputSchema';

export const QuizPackCreateOrConnectWithoutAdderInputSchema: z.ZodType<Prisma.QuizPackCreateOrConnectWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => QuizPackWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => QuizPackCreateWithoutAdderInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutAdderInputSchema) ]),
});

export default QuizPackCreateOrConnectWithoutAdderInputSchema;
