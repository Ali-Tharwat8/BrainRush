import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestStatusSchema } from './RequestStatusSchema';
import { UserCreateNestedOneWithoutReportsReceivedInputSchema } from './UserCreateNestedOneWithoutReportsReceivedInputSchema';
import { UserCreateNestedOneWithoutReportsFiledInputSchema } from './UserCreateNestedOneWithoutReportsFiledInputSchema';

export const ReportCreateWithoutNotificationsInputSchema: z.ZodType<Prisma.ReportCreateWithoutNotificationsInput> = z.strictObject({
  id: z.string().optional(),
  status: z.lazy(() => RequestStatusSchema).optional(),
  content: z.string(),
  creationDate: z.coerce.date().optional(),
  reported: z.lazy(() => UserCreateNestedOneWithoutReportsReceivedInputSchema),
  reporter: z.lazy(() => UserCreateNestedOneWithoutReportsFiledInputSchema).optional(),
});

export default ReportCreateWithoutNotificationsInputSchema;
