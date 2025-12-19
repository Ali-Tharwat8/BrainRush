import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackCreateWithoutPartiesInputSchema } from './QuizPackCreateWithoutPartiesInputSchema';
import { QuizPackUncheckedCreateWithoutPartiesInputSchema } from './QuizPackUncheckedCreateWithoutPartiesInputSchema';
import { QuizPackCreateOrConnectWithoutPartiesInputSchema } from './QuizPackCreateOrConnectWithoutPartiesInputSchema';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';

export const QuizPackCreateNestedOneWithoutPartiesInputSchema: z.ZodType<Prisma.QuizPackCreateNestedOneWithoutPartiesInput> = z.strictObject({
  create: z.union([ z.lazy(() => QuizPackCreateWithoutPartiesInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutPartiesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => QuizPackCreateOrConnectWithoutPartiesInputSchema).optional(),
  connect: z.lazy(() => QuizPackWhereUniqueInputSchema).optional(),
});

export default QuizPackCreateNestedOneWithoutPartiesInputSchema;
