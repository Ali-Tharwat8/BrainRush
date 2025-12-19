import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithoutCauserUserInputSchema } from './NotificationUpdateWithoutCauserUserInputSchema';
import { NotificationUncheckedUpdateWithoutCauserUserInputSchema } from './NotificationUncheckedUpdateWithoutCauserUserInputSchema';
import { NotificationCreateWithoutCauserUserInputSchema } from './NotificationCreateWithoutCauserUserInputSchema';
import { NotificationUncheckedCreateWithoutCauserUserInputSchema } from './NotificationUncheckedCreateWithoutCauserUserInputSchema';

export const NotificationUpsertWithWhereUniqueWithoutCauserUserInputSchema: z.ZodType<Prisma.NotificationUpsertWithWhereUniqueWithoutCauserUserInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => NotificationUpdateWithoutCauserUserInputSchema), z.lazy(() => NotificationUncheckedUpdateWithoutCauserUserInputSchema) ]),
  create: z.union([ z.lazy(() => NotificationCreateWithoutCauserUserInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutCauserUserInputSchema) ]),
});

export default NotificationUpsertWithWhereUniqueWithoutCauserUserInputSchema;
