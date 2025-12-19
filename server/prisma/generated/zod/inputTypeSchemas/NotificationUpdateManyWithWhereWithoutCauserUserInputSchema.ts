import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationScalarWhereInputSchema } from './NotificationScalarWhereInputSchema';
import { NotificationUpdateManyMutationInputSchema } from './NotificationUpdateManyMutationInputSchema';
import { NotificationUncheckedUpdateManyWithoutCauserUserInputSchema } from './NotificationUncheckedUpdateManyWithoutCauserUserInputSchema';

export const NotificationUpdateManyWithWhereWithoutCauserUserInputSchema: z.ZodType<Prisma.NotificationUpdateManyWithWhereWithoutCauserUserInput> = z.strictObject({
  where: z.lazy(() => NotificationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => NotificationUpdateManyMutationInputSchema), z.lazy(() => NotificationUncheckedUpdateManyWithoutCauserUserInputSchema) ]),
});

export default NotificationUpdateManyWithWhereWithoutCauserUserInputSchema;
