import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackCreateWithoutPartiesInputSchema } from './QuizPackCreateWithoutPartiesInputSchema';
import { QuizPackUncheckedCreateWithoutPartiesInputSchema } from './QuizPackUncheckedCreateWithoutPartiesInputSchema';
import { QuizPackCreateOrConnectWithoutPartiesInputSchema } from './QuizPackCreateOrConnectWithoutPartiesInputSchema';
import { QuizPackUpsertWithoutPartiesInputSchema } from './QuizPackUpsertWithoutPartiesInputSchema';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';
import { QuizPackWhereUniqueInputSchema } from './QuizPackWhereUniqueInputSchema';
import { QuizPackUpdateToOneWithWhereWithoutPartiesInputSchema } from './QuizPackUpdateToOneWithWhereWithoutPartiesInputSchema';
import { QuizPackUpdateWithoutPartiesInputSchema } from './QuizPackUpdateWithoutPartiesInputSchema';
import { QuizPackUncheckedUpdateWithoutPartiesInputSchema } from './QuizPackUncheckedUpdateWithoutPartiesInputSchema';

export const QuizPackUpdateOneWithoutPartiesNestedInputSchema: z.ZodType<Prisma.QuizPackUpdateOneWithoutPartiesNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => QuizPackCreateWithoutPartiesInputSchema), z.lazy(() => QuizPackUncheckedCreateWithoutPartiesInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => QuizPackCreateOrConnectWithoutPartiesInputSchema).optional(),
  upsert: z.lazy(() => QuizPackUpsertWithoutPartiesInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => QuizPackWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => QuizPackWhereInputSchema) ]).optional(),
  connect: z.lazy(() => QuizPackWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => QuizPackUpdateToOneWithWhereWithoutPartiesInputSchema), z.lazy(() => QuizPackUpdateWithoutPartiesInputSchema), z.lazy(() => QuizPackUncheckedUpdateWithoutPartiesInputSchema) ]).optional(),
});

export default QuizPackUpdateOneWithoutPartiesNestedInputSchema;
