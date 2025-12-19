import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';
import { RequestCreateWithoutQuizPackInputSchema } from './RequestCreateWithoutQuizPackInputSchema';
import { RequestUncheckedCreateWithoutQuizPackInputSchema } from './RequestUncheckedCreateWithoutQuizPackInputSchema';

export const RequestCreateOrConnectWithoutQuizPackInputSchema: z.ZodType<Prisma.RequestCreateOrConnectWithoutQuizPackInput> = z.strictObject({
  where: z.lazy(() => RequestWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => RequestCreateWithoutQuizPackInputSchema), z.lazy(() => RequestUncheckedCreateWithoutQuizPackInputSchema) ]),
});

export default RequestCreateOrConnectWithoutQuizPackInputSchema;
