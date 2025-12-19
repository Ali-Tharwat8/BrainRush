import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackCreateWithoutAdderInputSchema } from './QuizPackCreateWithoutAdderInputSchema';
import { QuizPackUncheckedCreateWithoutAdderInputSchema } from './QuizPackUncheckedCreateWithoutAdderInputSchema';
import { QuizPackCreateOrConnectWithoutAdderInputSchema } from './QuizPackCreateOrConnectWithoutAdderInputSchema';
import { QuizPackCreateManyAdderInputEnvelopeSchema } from './QuizPackCreateManyAdderInputEnvelopeSchema';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';

export const QuizPackUncheckedCreateNestedManyWithoutAdderInputSchema: z.ZodType<Prisma.QuizPackUncheckedCreateNestedManyWithoutAdderInput> = z.strictObject({
  create: z.union([ z.lazy(() => QuizPackCreateWithoutAdderInputSchema), z.lazy(() => QuizPackCreateWithoutAdderInputSchema).array(), z.lazy(() => QuizPackUncheckedCreateWithoutAdderInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutAdderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => QuizPackCreateOrConnectWithoutAdderInputSchema), z.lazy(() => QuizPackCreateOrConnectWithoutAdderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => QuizPackCreateManyAdderInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => QuizPackWhereUniqueInputSchema), z.lazy(() => QuizPackWhereUniqueInputSchema).array() ]).optional(),
});

export default QuizPackUncheckedCreateNestedManyWithoutAdderInputSchema;
