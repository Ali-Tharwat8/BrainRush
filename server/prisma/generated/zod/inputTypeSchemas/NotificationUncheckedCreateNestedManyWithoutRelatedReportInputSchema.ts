import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateWithoutRelatedReportInputSchema } from './NotificationCreateWithoutRelatedReportInputSchema';
import { NotificationUncheckedCreateWithoutRelatedReportInputSchema } from './NotificationUncheckedCreateWithoutRelatedReportInputSchema';
import { NotificationCreateOrConnectWithoutRelatedReportInputSchema } from './NotificationCreateOrConnectWithoutRelatedReportInputSchema';
import { NotificationCreateManyRelatedReportInputEnvelopeSchema } from './NotificationCreateManyRelatedReportInputEnvelopeSchema';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';

export const NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema: z.ZodType<Prisma.NotificationUncheckedCreateNestedManyWithoutRelatedReportInput> = z.strictObject({
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedReportInputSchema), z.lazy(() => NotificationCreateWithoutRelatedReportInputSchema).array(), z.lazy(() => NotificationUncheckedCreateWithoutRelatedReportInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedReportInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => NotificationCreateOrConnectWithoutRelatedReportInputSchema), z.lazy(() => NotificationCreateOrConnectWithoutRelatedReportInputSchema).array() ]).optional(),
  createMany: z.lazy(() => NotificationCreateManyRelatedReportInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
});

export default NotificationUncheckedCreateNestedManyWithoutRelatedReportInputSchema;
