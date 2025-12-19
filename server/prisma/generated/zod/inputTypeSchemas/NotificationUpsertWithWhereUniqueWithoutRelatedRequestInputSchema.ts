import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithoutRelatedRequestInputSchema } from './NotificationUpdateWithoutRelatedRequestInputSchema';
import { NotificationUncheckedUpdateWithoutRelatedRequestInputSchema } from './NotificationUncheckedUpdateWithoutRelatedRequestInputSchema';
import { NotificationCreateWithoutRelatedRequestInputSchema } from './NotificationCreateWithoutRelatedRequestInputSchema';
import { NotificationUncheckedCreateWithoutRelatedRequestInputSchema } from './NotificationUncheckedCreateWithoutRelatedRequestInputSchema';

export const NotificationUpsertWithWhereUniqueWithoutRelatedRequestInputSchema: z.ZodType<Prisma.NotificationUpsertWithWhereUniqueWithoutRelatedRequestInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => NotificationUpdateWithoutRelatedRequestInputSchema), z.lazy(() => NotificationUncheckedUpdateWithoutRelatedRequestInputSchema) ]),
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedRequestInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedRequestInputSchema) ]),
});

export default NotificationUpsertWithWhereUniqueWithoutRelatedRequestInputSchema;
