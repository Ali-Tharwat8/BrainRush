import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationCreateWithoutRelatedPartyInputSchema } from './NotificationCreateWithoutRelatedPartyInputSchema';
import { NotificationUncheckedCreateWithoutRelatedPartyInputSchema } from './NotificationUncheckedCreateWithoutRelatedPartyInputSchema';

export const NotificationCreateOrConnectWithoutRelatedPartyInputSchema: z.ZodType<Prisma.NotificationCreateOrConnectWithoutRelatedPartyInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedPartyInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedPartyInputSchema) ]),
});

export default NotificationCreateOrConnectWithoutRelatedPartyInputSchema;
