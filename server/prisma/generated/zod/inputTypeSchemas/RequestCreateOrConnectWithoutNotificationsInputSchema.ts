import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';
import { RequestCreateWithoutNotificationsInputSchema } from './RequestCreateWithoutNotificationsInputSchema';
import { RequestUncheckedCreateWithoutNotificationsInputSchema } from './RequestUncheckedCreateWithoutNotificationsInputSchema';

export const RequestCreateOrConnectWithoutNotificationsInputSchema: z.ZodType<Prisma.RequestCreateOrConnectWithoutNotificationsInput> = z.strictObject({
  where: z.lazy(() => RequestWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => RequestCreateWithoutNotificationsInputSchema), z.lazy(() => RequestUncheckedCreateWithoutNotificationsInputSchema) ]),
});

export default RequestCreateOrConnectWithoutNotificationsInputSchema;
