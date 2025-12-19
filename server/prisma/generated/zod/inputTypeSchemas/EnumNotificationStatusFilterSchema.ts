import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationStatusSchema } from './NotificationStatusSchema';
import { NestedEnumNotificationStatusFilterSchema } from './NestedEnumNotificationStatusFilterSchema';

export const EnumNotificationStatusFilterSchema: z.ZodType<Prisma.EnumNotificationStatusFilter> = z.strictObject({
  equals: z.lazy(() => NotificationStatusSchema).optional(),
  in: z.lazy(() => NotificationStatusSchema).array().optional(),
  notIn: z.lazy(() => NotificationStatusSchema).array().optional(),
  not: z.union([ z.lazy(() => NotificationStatusSchema), z.lazy(() => NestedEnumNotificationStatusFilterSchema) ]).optional(),
});

export default EnumNotificationStatusFilterSchema;
