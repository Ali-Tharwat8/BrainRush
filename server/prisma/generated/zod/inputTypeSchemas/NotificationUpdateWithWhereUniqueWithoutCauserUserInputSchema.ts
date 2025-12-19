import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithoutCauserUserInputSchema } from './NotificationUpdateWithoutCauserUserInputSchema';
import { NotificationUncheckedUpdateWithoutCauserUserInputSchema } from './NotificationUncheckedUpdateWithoutCauserUserInputSchema';

export const NotificationUpdateWithWhereUniqueWithoutCauserUserInputSchema: z.ZodType<Prisma.NotificationUpdateWithWhereUniqueWithoutCauserUserInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => NotificationUpdateWithoutCauserUserInputSchema), z.lazy(() => NotificationUncheckedUpdateWithoutCauserUserInputSchema) ]),
});

export default NotificationUpdateWithWhereUniqueWithoutCauserUserInputSchema;
