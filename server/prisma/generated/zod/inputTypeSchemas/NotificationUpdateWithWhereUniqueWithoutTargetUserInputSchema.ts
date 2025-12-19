import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithoutTargetUserInputSchema } from './NotificationUpdateWithoutTargetUserInputSchema';
import { NotificationUncheckedUpdateWithoutTargetUserInputSchema } from './NotificationUncheckedUpdateWithoutTargetUserInputSchema';

export const NotificationUpdateWithWhereUniqueWithoutTargetUserInputSchema: z.ZodType<Prisma.NotificationUpdateWithWhereUniqueWithoutTargetUserInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => NotificationUpdateWithoutTargetUserInputSchema), z.lazy(() => NotificationUncheckedUpdateWithoutTargetUserInputSchema) ]),
});

export default NotificationUpdateWithWhereUniqueWithoutTargetUserInputSchema;
