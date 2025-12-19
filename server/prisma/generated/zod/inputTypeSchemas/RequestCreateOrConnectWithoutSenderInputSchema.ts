import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';
import { RequestCreateWithoutSenderInputSchema } from './RequestCreateWithoutSenderInputSchema';
import { RequestUncheckedCreateWithoutSenderInputSchema } from './RequestUncheckedCreateWithoutSenderInputSchema';

export const RequestCreateOrConnectWithoutSenderInputSchema: z.ZodType<Prisma.RequestCreateOrConnectWithoutSenderInput> = z.strictObject({
  where: z.lazy(() => RequestWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => RequestCreateWithoutSenderInputSchema), z.lazy(() => RequestUncheckedCreateWithoutSenderInputSchema) ]),
});

export default RequestCreateOrConnectWithoutSenderInputSchema;
