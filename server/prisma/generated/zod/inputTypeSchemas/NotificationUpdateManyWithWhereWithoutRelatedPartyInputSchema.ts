import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationScalarWhereInputSchema } from './NotificationScalarWhereInputSchema';
import { NotificationUpdateManyMutationInputSchema } from './NotificationUpdateManyMutationInputSchema';
import { NotificationUncheckedUpdateManyWithoutRelatedPartyInputSchema } from './NotificationUncheckedUpdateManyWithoutRelatedPartyInputSchema';

export const NotificationUpdateManyWithWhereWithoutRelatedPartyInputSchema: z.ZodType<Prisma.NotificationUpdateManyWithWhereWithoutRelatedPartyInput> = z.strictObject({
  where: z.lazy(() => NotificationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => NotificationUpdateManyMutationInputSchema), z.lazy(() => NotificationUncheckedUpdateManyWithoutRelatedPartyInputSchema) ]),
});

export default NotificationUpdateManyWithWhereWithoutRelatedPartyInputSchema;
