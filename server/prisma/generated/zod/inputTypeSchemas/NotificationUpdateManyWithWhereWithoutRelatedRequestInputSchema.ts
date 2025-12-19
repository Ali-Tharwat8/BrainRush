import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationScalarWhereInputSchema } from './NotificationScalarWhereInputSchema';
import { NotificationUpdateManyMutationInputSchema } from './NotificationUpdateManyMutationInputSchema';
import { NotificationUncheckedUpdateManyWithoutRelatedRequestInputSchema } from './NotificationUncheckedUpdateManyWithoutRelatedRequestInputSchema';

export const NotificationUpdateManyWithWhereWithoutRelatedRequestInputSchema: z.ZodType<Prisma.NotificationUpdateManyWithWhereWithoutRelatedRequestInput> = z.strictObject({
  where: z.lazy(() => NotificationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => NotificationUpdateManyMutationInputSchema), z.lazy(() => NotificationUncheckedUpdateManyWithoutRelatedRequestInputSchema) ]),
});

export default NotificationUpdateManyWithWhereWithoutRelatedRequestInputSchema;
