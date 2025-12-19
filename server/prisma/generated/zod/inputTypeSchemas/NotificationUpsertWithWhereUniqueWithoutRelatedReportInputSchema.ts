import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithoutRelatedReportInputSchema } from './NotificationUpdateWithoutRelatedReportInputSchema';
import { NotificationUncheckedUpdateWithoutRelatedReportInputSchema } from './NotificationUncheckedUpdateWithoutRelatedReportInputSchema';
import { NotificationCreateWithoutRelatedReportInputSchema } from './NotificationCreateWithoutRelatedReportInputSchema';
import { NotificationUncheckedCreateWithoutRelatedReportInputSchema } from './NotificationUncheckedCreateWithoutRelatedReportInputSchema';

export const NotificationUpsertWithWhereUniqueWithoutRelatedReportInputSchema: z.ZodType<Prisma.NotificationUpsertWithWhereUniqueWithoutRelatedReportInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => NotificationUpdateWithoutRelatedReportInputSchema), z.lazy(() => NotificationUncheckedUpdateWithoutRelatedReportInputSchema) ]),
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedReportInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedReportInputSchema) ]),
});

export default NotificationUpsertWithWhereUniqueWithoutRelatedReportInputSchema;
