import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithoutTargetUserInputSchema } from './NotificationUpdateWithoutTargetUserInputSchema';
import { NotificationUncheckedUpdateWithoutTargetUserInputSchema } from './NotificationUncheckedUpdateWithoutTargetUserInputSchema';
import { NotificationCreateWithoutTargetUserInputSchema } from './NotificationCreateWithoutTargetUserInputSchema';
import { NotificationUncheckedCreateWithoutTargetUserInputSchema } from './NotificationUncheckedCreateWithoutTargetUserInputSchema';

export const NotificationUpsertWithWhereUniqueWithoutTargetUserInputSchema: z.ZodType<Prisma.NotificationUpsertWithWhereUniqueWithoutTargetUserInput> = z.strictObject({
  where: z.lazy(() => NotificationWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => NotificationUpdateWithoutTargetUserInputSchema), z.lazy(() => NotificationUncheckedUpdateWithoutTargetUserInputSchema) ]),
  create: z.union([ z.lazy(() => NotificationCreateWithoutTargetUserInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutTargetUserInputSchema) ]),
});

export default NotificationUpsertWithWhereUniqueWithoutTargetUserInputSchema;
