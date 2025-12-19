import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestUpdateWithoutQuizPackInputSchema } from './RequestUpdateWithoutQuizPackInputSchema';
import { RequestUncheckedUpdateWithoutQuizPackInputSchema } from './RequestUncheckedUpdateWithoutQuizPackInputSchema';
import { RequestCreateWithoutQuizPackInputSchema } from './RequestCreateWithoutQuizPackInputSchema';
import { RequestUncheckedCreateWithoutQuizPackInputSchema } from './RequestUncheckedCreateWithoutQuizPackInputSchema';
import { RequestWhereInputSchema } from './RequestWhereInputSchema';

export const RequestUpsertWithoutQuizPackInputSchema: z.ZodType<Prisma.RequestUpsertWithoutQuizPackInput> = z.strictObject({
  update: z.union([ z.lazy(() => RequestUpdateWithoutQuizPackInputSchema), z.lazy(() => RequestUncheckedUpdateWithoutQuizPackInputSchema) ]),
  create: z.union([ z.lazy(() => RequestCreateWithoutQuizPackInputSchema), z.lazy(() => RequestUncheckedCreateWithoutQuizPackInputSchema) ]),
  where: z.lazy(() => RequestWhereInputSchema).optional(),
});

export default RequestUpsertWithoutQuizPackInputSchema;
