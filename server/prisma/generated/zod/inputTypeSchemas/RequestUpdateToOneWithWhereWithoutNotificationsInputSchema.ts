import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestWhereInputSchema } from './RequestWhereInputSchema';
import { RequestUpdateWithoutNotificationsInputSchema } from './RequestUpdateWithoutNotificationsInputSchema';
import { RequestUncheckedUpdateWithoutNotificationsInputSchema } from './RequestUncheckedUpdateWithoutNotificationsInputSchema';

export const RequestUpdateToOneWithWhereWithoutNotificationsInputSchema: z.ZodType<Prisma.RequestUpdateToOneWithWhereWithoutNotificationsInput> = z.strictObject({
  where: z.lazy(() => RequestWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => RequestUpdateWithoutNotificationsInputSchema), z.lazy(() => RequestUncheckedUpdateWithoutNotificationsInputSchema) ]),
});

export default RequestUpdateToOneWithWhereWithoutNotificationsInputSchema;
