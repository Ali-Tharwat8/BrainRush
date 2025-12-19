import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationCreateWithoutRelatedRequestInputSchema } from './NotificationCreateWithoutRelatedRequestInputSchema';
import { NotificationUncheckedCreateWithoutRelatedRequestInputSchema } from './NotificationUncheckedCreateWithoutRelatedRequestInputSchema';

export const NotificationCreateOrConnectWithoutRelatedRequestInputSchema: z.ZodType<Prisma.NotificationCreateOrConnectWithoutRelatedRequestInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedRequestInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedRequestInputSchema) ]),
});

export default NotificationCreateOrConnectWithoutRelatedRequestInputSchema;
