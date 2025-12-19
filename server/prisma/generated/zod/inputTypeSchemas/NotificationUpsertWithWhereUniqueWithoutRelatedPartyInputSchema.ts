import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithoutRelatedPartyInputSchema } from './NotificationUpdateWithoutRelatedPartyInputSchema';
import { NotificationUncheckedUpdateWithoutRelatedPartyInputSchema } from './NotificationUncheckedUpdateWithoutRelatedPartyInputSchema';
import { NotificationCreateWithoutRelatedPartyInputSchema } from './NotificationCreateWithoutRelatedPartyInputSchema';
import { NotificationUncheckedCreateWithoutRelatedPartyInputSchema } from './NotificationUncheckedCreateWithoutRelatedPartyInputSchema';

export const NotificationUpsertWithWhereUniqueWithoutRelatedPartyInputSchema: z.ZodType<Prisma.NotificationUpsertWithWhereUniqueWithoutRelatedPartyInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => NotificationUpdateWithoutRelatedPartyInputSchema), z.lazy(() => NotificationUncheckedUpdateWithoutRelatedPartyInputSchema) ]),
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedPartyInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedPartyInputSchema) ]),
});

export default NotificationUpsertWithWhereUniqueWithoutRelatedPartyInputSchema;
