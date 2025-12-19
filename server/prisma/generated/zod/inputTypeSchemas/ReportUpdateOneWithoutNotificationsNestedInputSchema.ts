import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportCreateWithoutNotificationsInputSchema } from './ReportCreateWithoutNotificationsInputSchema';
import { ReportUncheckedCreateWithoutNotificationsInputSchema } from './ReportUncheckedCreateWithoutNotificationsInputSchema';
import { ReportCreateOrConnectWithoutNotificationsInputSchema } from './ReportCreateOrConnectWithoutNotificationsInputSchema';
import { ReportUpsertWithoutNotificationsInputSchema } from './ReportUpsertWithoutNotificationsInputSchema';
import { ReportWhereInputSchema } from './ReportWhereInputSchema';
import { ReportWhereUniqueInputSchema } from './ReportWhereUniqueInputSchema';
import { ReportUpdateToOneWithWhereWithoutNotificationsInputSchema } from './ReportUpdateToOneWithWhereWithoutNotificationsInputSchema';
import { ReportUpdateWithoutNotificationsInputSchema } from './ReportUpdateWithoutNotificationsInputSchema';
import { ReportUncheckedUpdateWithoutNotificationsInputSchema } from './ReportUncheckedUpdateWithoutNotificationsInputSchema';

export const ReportUpdateOneWithoutNotificationsNestedInputSchema: z.ZodType<Prisma.ReportUpdateOneWithoutNotificationsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ReportCreateWithoutNotificationsInputSchema), z.lazy(() => ReportUncheckedCreateWithoutNotificationsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ReportCreateOrConnectWithoutNotificationsInputSchema).optional(),
  upsert: z.lazy(() => ReportUpsertWithoutNotificationsInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => ReportWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => ReportWhereInputSchema) ]).optional(),
  connect: z.lazy(() => ReportWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => ReportUpdateToOneWithWhereWithoutNotificationsInputSchema), z.lazy(() => ReportUpdateWithoutNotificationsInputSchema), z.lazy(() => ReportUncheckedUpdateWithoutNotificationsInputSchema) ]).optional(),
});

export default ReportUpdateOneWithoutNotificationsNestedInputSchema;
