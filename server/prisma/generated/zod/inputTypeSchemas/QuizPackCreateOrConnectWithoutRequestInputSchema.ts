import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';
import { QuizPackCreateWithoutRequestInputSchema } from './QuizPackCreateWithoutRequestInputSchema';
import { QuizPackUncheckedCreateWithoutRequestInputSchema } from './QuizPackUncheckedCreateWithoutRequestInputSchema';

export const QuizPackCreateOrConnectWithoutRequestInputSchema: z.ZodType<Prisma.QuizPackCreateOrConnectWithoutRequestInput> = z.strictObject({
  where: z.lazy(() => QuizPackWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => QuizPackCreateWithoutRequestInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutRequestInputSchema) ]),
});

export default QuizPackCreateOrConnectWithoutRequestInputSchema;
