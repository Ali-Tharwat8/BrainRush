import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithoutRelatedPartyInputSchema } from './NotificationUpdateWithoutRelatedPartyInputSchema';
import { NotificationUncheckedUpdateWithoutRelatedPartyInputSchema } from './NotificationUncheckedUpdateWithoutRelatedPartyInputSchema';

export const NotificationUpdateWithWhereUniqueWithoutRelatedPartyInputSchema: z.ZodType<Prisma.NotificationUpdateWithWhereUniqueWithoutRelatedPartyInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => NotificationUpdateWithoutRelatedPartyInputSchema), z.lazy(() => NotificationUncheckedUpdateWithoutRelatedPartyInputSchema) ]),
});

export default NotificationUpdateWithWhereUniqueWithoutRelatedPartyInputSchema;
