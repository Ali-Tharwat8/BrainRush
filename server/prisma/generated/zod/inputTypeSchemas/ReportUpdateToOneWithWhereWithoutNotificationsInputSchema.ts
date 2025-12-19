import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { ReportWhereInputSchema } from './ReportWhereInputSchema';
import { ReportUpdateWithoutNotificationsInputSchema } from './ReportUpdateWithoutNotificationsInputSchema';
import { ReportUncheckedUpdateWithoutNotificationsInputSchema } from './ReportUncheckedUpdateWithoutNotificationsInputSchema';

export const ReportUpdateToOneWithWhereWithoutNotificationsInputSchema: z.ZodType<Prisma.ReportUpdateToOneWithWhereWithoutNotificationsInput> = z.strictObject({
  where: z.lazy(() => ReportWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => ReportUpdateWithoutNotificationsInputSchema), z.lazy(() => ReportUncheckedUpdateWithoutNotificationsInputSchema) ]),
});

export default ReportUpdateToOneWithWhereWithoutNotificationsInputSchema;
