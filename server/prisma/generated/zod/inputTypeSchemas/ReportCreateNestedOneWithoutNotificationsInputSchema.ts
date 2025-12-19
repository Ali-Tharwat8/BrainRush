import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportCreateWithoutNotificationsInputSchema } from './ReportCreateWithoutNotificationsInputSchema';
import { ReportUncheckedCreateWithoutNotificationsInputSchema } from './ReportUncheckedCreateWithoutNotificationsInputSchema';
import { ReportCreateOrConnectWithoutNotificationsInputSchema } from './ReportCreateOrConnectWithoutNotificationsInputSchema';
import { ReportWhereUniqueInputSchema } from './ReportWhereUniqueInputSchema';

export const ReportCreateNestedOneWithoutNotificationsInputSchema: z.ZodType<Prisma.ReportCreateNestedOneWithoutNotificationsInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReportCreateWithoutNotificationsInputSchema), z.lazy(() => ReportUncheckedCreateWithoutNotificationsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ReportCreateOrConnectWithoutNotificationsInputSchema).optional(),
  connect: z.lazy(() => ReportWhereUniqueInputSchema).optional(),
});

export default ReportCreateNestedOneWithoutNotificationsInputSchema;
