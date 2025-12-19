import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithoutRelatedReportInputSchema } from './NotificationUpdateWithoutRelatedReportInputSchema';
import { NotificationUncheckedUpdateWithoutRelatedReportInputSchema } from './NotificationUncheckedUpdateWithoutRelatedReportInputSchema';

export const NotificationUpdateWithWhereUniqueWithoutRelatedReportInputSchema: z.ZodType<Prisma.NotificationUpdateWithWhereUniqueWithoutRelatedReportInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => NotificationUpdateWithoutRelatedReportInputSchema), z.lazy(() => NotificationUncheckedUpdateWithoutRelatedReportInputSchema) ]),
});

export default NotificationUpdateWithWhereUniqueWithoutRelatedReportInputSchema;
