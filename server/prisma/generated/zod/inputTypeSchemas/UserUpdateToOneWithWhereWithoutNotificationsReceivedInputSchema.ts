import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutNotificationsReceivedInputSchema } from './UserUpdateWithoutNotificationsReceivedInputSchema';
import { UserUncheckedUpdateWithoutNotificationsReceivedInputSchema } from './UserUncheckedUpdateWithoutNotificationsReceivedInputSchema';

export const UserUpdateToOneWithWhereWithoutNotificationsReceivedInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutNotificationsReceivedInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutNotificationsReceivedInputSchema), z.lazy(() => UserUncheckedUpdateWithoutNotificationsReceivedInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutNotificationsReceivedInputSchema;
