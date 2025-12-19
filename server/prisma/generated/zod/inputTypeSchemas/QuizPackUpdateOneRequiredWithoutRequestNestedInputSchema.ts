import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackCreateWithoutRequestInputSchema } from './QuizPackCreateWithoutRequestInputSchema';
import { QuizPackUncheckedCreateWithoutRequestInputSchema } from './QuizPackUncheckedCreateWithoutRequestInputSchema';
import { QuizPackCreateOrConnectWithoutRequestInputSchema } from './QuizPackCreateOrConnectWithoutRequestInputSchema';
import { QuizPackUpsertWithoutRequestInputSchema } from './QuizPackUpsertWithoutRequestInputSchema';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';
import { QuizPackUpdateToOneWithWhereWithoutRequestInputSchema } from './QuizPackUpdateToOneWithWhereWithoutRequestInputSchema';
import { QuizPackUpdateWithoutRequestInputSchema } from './QuizPackUpdateWithoutRequestInputSchema';
import { QuizPackUncheckedUpdateWithoutRequestInputSchema } from './QuizPackUncheckedUpdateWithoutRequestInputSchema';

export const QuizPackUpdateOneRequiredWithoutRequestNestedInputSchema: z.ZodType<Prisma.QuizPackUpdateOneRequiredWithoutRequestNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => QuizPackCreateWithoutRequestInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutRequestInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => QuizPackCreateOrConnectWithoutRequestInputSchema).optional(),
  upsert: z.lazy(() => QuizPackUpsertWithoutRequestInputSchema).optional(),
  connect: z.lazy(() => QuizPackWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => QuizPackUpdateToOneWithWhereWithoutRequestInputSchema), z.lazy(() => QuizPackUpdateWithoutRequestInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutRequestInputSchema) ]).optional(),
});

export default QuizPackUpdateOneRequiredWithoutRequestNestedInputSchema;
