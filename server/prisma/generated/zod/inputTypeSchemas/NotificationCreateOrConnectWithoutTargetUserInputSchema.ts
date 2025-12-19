import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationCreateWithoutTargetUserInputSchema } from './NotificationCreateWithoutTargetUserInputSchema';
import { NotificationUncheckedCreateWithoutTargetUserInputSchema } from './NotificationUncheckedCreateWithoutTargetUserInputSchema';

export const NotificationCreateOrConnectWithoutTargetUserInputSchema: z.ZodType<Prisma.NotificationCreateOrConnectWithoutTargetUserInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => NotificationCreateWithoutTargetUserInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutTargetUserInputSchema) ]),
});

export default NotificationCreateOrConnectWithoutTargetUserInputSchema;
