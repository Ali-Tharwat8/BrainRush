import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateWithoutTargetUserInputSchema } from './NotificationCreateWithoutTargetUserInputSchema';
import { NotificationUncheckedCreateWithoutTargetUserInputSchema } from './NotificationUncheckedCreateWithoutTargetUserInputSchema';
import { NotificationCreateOrConnectWithoutTargetUserInputSchema } from './NotificationCreateOrConnectWithoutTargetUserInputSchema';
import { NotificationCreateManyTargetUserInputEnvelopeSchema } from './NotificationCreateManyTargetUserInputEnvelopeSchema';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';

export const NotificationUncheckedCreateNestedManyWithoutTargetUserInputSchema: z.ZodType<Prisma.NotificationUncheckedCreateNestedManyWithoutTargetUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => NotificationCreateWithoutTargetUserInputSchema), z.lazy(() => NotificationCreateWithoutTargetUserInputSchema).array(), z.lazy(() => NotificationUncheckedCreateWithoutTargetUserInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutTargetUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => NotificationCreateOrConnectWithoutTargetUserInputSchema), z.lazy(() => NotificationCreateOrConnectWithoutTargetUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => NotificationCreateManyTargetUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
});

export default NotificationUncheckedCreateNestedManyWithoutTargetUserInputSchema;
