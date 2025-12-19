import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationCreateWithoutCauserUserInputSchema } from './NotificationCreateWithoutCauserUserInputSchema';
import { NotificationUncheckedCreateWithoutCauserUserInputSchema } from './NotificationUncheckedCreateWithoutCauserUserInputSchema';

export const NotificationCreateOrConnectWithoutCauserUserInputSchema: z.ZodType<Prisma.NotificationCreateOrConnectWithoutCauserUserInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => NotificationCreateWithoutCauserUserInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutCauserUserInputSchema) ]),
});

export default NotificationCreateOrConnectWithoutCauserUserInputSchema;
