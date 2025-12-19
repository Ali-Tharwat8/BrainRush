import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportWhereUniqueInputSchema } from './ReportWhereUniqueInputSchema';
import { ReportCreateWithoutNotificationsInputSchema } from './ReportCreateWithoutNotificationsInputSchema';
import { ReportUncheckedCreateWithoutNotificationsInputSchema } from './ReportUncheckedCreateWithoutNotificationsInputSchema';

export const ReportCreateOrConnectWithoutNotificationsInputSchema: z.ZodType<Prisma.ReportCreateOrConnectWithoutNotificationsInput> = z.strictObject({
  where: z.lazy(() => ReportWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ReportCreateWithoutNotificationsInputSchema), z.lazy(() => ReportUncheckedCreateWithoutNotificationsInputSchema) ]),
});

export default ReportCreateOrConnectWithoutNotificationsInputSchema;
