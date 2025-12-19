import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationCreateWithoutRelatedReportInputSchema } from './NotificationCreateWithoutRelatedReportInputSchema';
import { NotificationUncheckedCreateWithoutRelatedReportInputSchema } from './NotificationUncheckedCreateWithoutRelatedReportInputSchema';

export const NotificationCreateOrConnectWithoutRelatedReportInputSchema: z.ZodType<Prisma.NotificationCreateOrConnectWithoutRelatedReportInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedReportInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedReportInputSchema) ]),
});

export default NotificationCreateOrConnectWithoutRelatedReportInputSchema;
