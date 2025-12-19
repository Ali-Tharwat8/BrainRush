import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithoutRelatedRequestInputSchema } from './NotificationUpdateWithoutRelatedRequestInputSchema';
import { NotificationUncheckedUpdateWithoutRelatedRequestInputSchema } from './NotificationUncheckedUpdateWithoutRelatedRequestInputSchema';

export const NotificationUpdateWithWhereUniqueWithoutRelatedRequestInputSchema: z.ZodType<Prisma.NotificationUpdateWithWhereUniqueWithoutRelatedRequestInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => NotificationUpdateWithoutRelatedRequestInputSchema), z.lazy(() => NotificationUncheckedUpdateWithoutRelatedRequestInputSchema) ]),
});

export default NotificationUpdateWithWhereUniqueWithoutRelatedRequestInputSchema;
