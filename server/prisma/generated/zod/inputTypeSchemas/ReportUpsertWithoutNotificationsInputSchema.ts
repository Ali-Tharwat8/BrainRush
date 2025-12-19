import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportUpdateWithoutNotificationsInputSchema } from './ReportUpdateWithoutNotificationsInputSchema';
import { ReportUncheckedUpdateWithoutNotificationsInputSchema } from './ReportUncheckedUpdateWithoutNotificationsInputSchema';
import { ReportCreateWithoutNotificationsInputSchema } from './ReportCreateWithoutNotificationsInputSchema';
import { ReportUncheckedCreateWithoutNotificationsInputSchema } from './ReportUncheckedCreateWithoutNotificationsInputSchema';
import { ReportWhereInputSchema } from './ReportWhereInputSchema';

export const ReportUpsertWithoutNotificationsInputSchema: z.ZodType<Prisma.ReportUpsertWithoutNotificationsInput> = z.strictObject({
  update: z.union([ z.lazy(() => ReportUpdateWithoutNotificationsInputSchema), z.lazy(() => ReportUncheckedUpdateWithoutNotificationsInputSchema) ]),
  create: z.union([ z.lazy(() => ReportCreateWithoutNotificationsInputSchema), z.lazy(() => ReportUncheckedCreateWithoutNotificationsInputSchema) ]),
  where: z.lazy(() => ReportWhereInputSchema).optional(),
});

export default ReportUpsertWithoutNotificationsInputSchema;
