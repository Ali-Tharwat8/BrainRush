import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestCreateWithoutQuizPackInputSchema } from './RequestCreateWithoutQuizPackInputSchema';
import { RequestUncheckedCreateWithoutQuizPackInputSchema } from './RequestUncheckedCreateWithoutQuizPackInputSchema';
import { RequestCreateOrConnectWithoutQuizPackInputSchema } from './RequestCreateOrConnectWithoutQuizPackInputSchema';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';

export const RequestCreateNestedOneWithoutQuizPackInputSchema: z.ZodType<Prisma.RequestCreateNestedOneWithoutQuizPackInput> = z.strictObject({
  create: z.union([ z.lazy(() => RequestCreateWithoutQuizPackInputSchema), z.lazy(() => RequestUncheckedCreateWithoutQuizPackInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => RequestCreateOrConnectWithoutQuizPackInputSchema).optional(),
  connect: z.lazy(() => RequestWhereUniqueInputSchema).optional(),
});

export default RequestCreateNestedOneWithoutQuizPackInputSchema;
