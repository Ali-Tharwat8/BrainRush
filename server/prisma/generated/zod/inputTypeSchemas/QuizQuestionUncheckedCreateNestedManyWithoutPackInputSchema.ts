import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizQuestionCreateWithoutPackInputSchema } from './QuizQuestionCreateWithoutPackInputSchema';
import { QuizQuestionUncheckedCreateWithoutPackInputSchema } from './QuizQuestionUncheckedCreateWithoutPackInputSchema';
import { QuizQuestionCreateOrConnectWithoutPackInputSchema } from './QuizQuestionCreateOrConnectWithoutPackInputSchema';
import { QuizQuestionCreateManyPackInputEnvelopeSchema } from './QuizQuestionCreateManyPackInputEnvelopeSchema';
import { QuizQuestionWhereUniqueInputSchema } from './QuizQuestionWhereUniqueInputSchema';

export const QuizQuestionUncheckedCreateNestedManyWithoutPackInputSchema: z.ZodType<Prisma.QuizQuestionUncheckedCreateNestedManyWithoutPackInput> = z.strictObject({
  create: z.union([ z.lazy(() => QuizQuestionCreateWithoutPackInputSchema), z.lazy(() => QuizQuestionCreateWithoutPackInputSchema).array(), z.lazy(() => QuizQuestionUncheckedCreateWithoutPackInputSchema), z.lazy(() => QuizQuestionUncheckedCreateWithoutPackInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => QuizQuestionCreateOrConnectWithoutPackInputSchema), z.lazy(() => QuizQuestionCreateOrConnectWithoutPackInputSchema).array() ]).optional(),
  createMany: z.lazy(() => QuizQuestionCreateManyPackInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => QuizQuestionWhereUniqueInputSchema), z.lazy(() => QuizQuestionWhereUniqueInputSchema).array() ]).optional(),
});

export default QuizQuestionUncheckedCreateNestedManyWithoutPackInputSchema;
