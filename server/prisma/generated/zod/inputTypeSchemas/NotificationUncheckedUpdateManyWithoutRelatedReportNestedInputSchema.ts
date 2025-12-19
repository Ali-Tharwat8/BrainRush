import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateWithoutRelatedReportInputSchema } from './NotificationCreateWithoutRelatedReportInputSchema';
import { NotificationUncheckedCreateWithoutRelatedReportInputSchema } from './NotificationUncheckedCreateWithoutRelatedReportInputSchema';
import { NotificationCreateOrConnectWithoutRelatedReportInputSchema } from './NotificationCreateOrConnectWithoutRelatedReportInputSchema';
import { NotificationUpsertWithWhereUniqueWithoutRelatedReportInputSchema } from './NotificationUpsertWithWhereUniqueWithoutRelatedReportInputSchema';
import { NotificationCreateManyRelatedReportInputEnvelopeSchema } from './NotificationCreateManyRelatedReportInputEnvelopeSchema';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithWhereUniqueWithoutRelatedReportInputSchema } from './NotificationUpdateWithWhereUniqueWithoutRelatedReportInputSchema';
import { NotificationUpdateManyWithWhereWithoutRelatedReportInputSchema } from './NotificationUpdateManyWithWhereWithoutRelatedReportInputSchema';
import { NotificationScalarWhereInputSchema } from './NotificationScalarWhereInputSchema';

export const NotificationUncheckedUpdateManyWithoutRelatedReportNestedInputSchema: z.ZodType<Prisma.NotificationUncheckedUpdateManyWithoutRelatedReportNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedReportInputSchema), z.lazy(() => NotificationCreateWithoutRelatedReportInputSchema).array(), z.lazy(() => NotificationUncheckedCreateWithoutRelatedReportInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedReportInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => NotificationCreateOrConnectWithoutRelatedReportInputSchema), z.lazy(() => NotificationCreateOrConnectWithoutRelatedReportInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => NotificationUpsertWithWhereUniqueWithoutRelatedReportInputSchema), z.lazy(() => NotificationUpsertWithWhereUniqueWithoutRelatedReportInputSchema).array() ]).optional(),
  createMany: z.lazy(() => NotificationCreateManyRelatedReportInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => NotificationUpdateWithWhereUniqueWithoutRelatedReportInputSchema), z.lazy(() => NotificationUpdateWithWhereUniqueWithoutRelatedReportInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => NotificationUpdateManyWithWhereWithoutRelatedReportInputSchema), z.lazy(() => NotificationUpdateManyWithWhereWithoutRelatedReportInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => NotificationScalarWhereInputSchema), z.lazy(() => NotificationScalarWhereInputSchema).array() ]).optional(),
});

export default NotificationUncheckedUpdateManyWithoutRelatedReportNestedInputSchema;
