import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationScalarWhereInputSchema } from './NotificationScalarWhereInputSchema';
import { NotificationUpdateManyMutationInputSchema } from './NotificationUpdateManyMutationInputSchema';
import { NotificationUncheckedUpdateManyWithoutRelatedReportInputSchema } from './NotificationUncheckedUpdateManyWithoutRelatedReportInputSchema';

export const NotificationUpdateManyWithWhereWithoutRelatedReportInputSchema: z.ZodType<Prisma.NotificationUpdateManyWithWhereWithoutRelatedReportInput> = z.strictObject({
  where: z.lazy(() => NotificationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => NotificationUpdateManyMutationInputSchema), z.lazy(() => NotificationUncheckedUpdateManyWithoutRelatedReportInputSchema) ]),
});

export default NotificationUpdateManyWithWhereWithoutRelatedReportInputSchema;
