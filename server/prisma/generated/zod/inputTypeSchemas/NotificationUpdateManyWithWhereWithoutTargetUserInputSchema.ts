import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationScalarWhereInputSchema } from './NotificationScalarWhereInputSchema';
import { NotificationUpdateManyMutationInputSchema } from './NotificationUpdateManyMutationInputSchema';
import { NotificationUncheckedUpdateManyWithoutTargetUserInputSchema } from './NotificationUncheckedUpdateManyWithoutTargetUserInputSchema';

export const NotificationUpdateManyWithWhereWithoutTargetUserInputSchema: z.ZodType<Prisma.NotificationUpdateManyWithWhereWithoutTargetUserInput> = z.strictObject({
  where: z.lazy(() => NotificationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => NotificationUpdateManyMutationInputSchema), z.lazy(() => NotificationUncheckedUpdateManyWithoutTargetUserInputSchema) ]),
});

export default NotificationUpdateManyWithWhereWithoutTargetUserInputSchema;
