import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackCreateWithoutRequestInputSchema } from './QuizPackCreateWithoutRequestInputSchema';
import { QuizPackUncheckedCreateWithoutRequestInputSchema } from './QuizPackUncheckedCreateWithoutRequestInputSchema';
import { QuizPackCreateOrConnectWithoutRequestInputSchema } from './QuizPackCreateOrConnectWithoutRequestInputSchema';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';

export const QuizPackCreateNestedOneWithoutRequestInputSchema: z.ZodType<Prisma.QuizPackCreateNestedOneWithoutRequestInput> = z.strictObject({
  create: z.union([ z.lazy(() => QuizPackCreateWithoutRequestInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutRequestInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => QuizPackCreateOrConnectWithoutRequestInputSchema).optional(),
  connect: z.lazy(() => QuizPackWhereUniqueInputSchema).optional(),
});

export default QuizPackCreateNestedOneWithoutRequestInputSchema;
