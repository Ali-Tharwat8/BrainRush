import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateWithoutCauserUserInputSchema } from './NotificationCreateWithoutCauserUserInputSchema';
import { NotificationUncheckedCreateWithoutCauserUserInputSchema } from './NotificationUncheckedCreateWithoutCauserUserInputSchema';
import { NotificationCreateOrConnectWithoutCauserUserInputSchema } from './NotificationCreateOrConnectWithoutCauserUserInputSchema';
import { NotificationCreateManyCauserUserInputEnvelopeSchema } from './NotificationCreateManyCauserUserInputEnvelopeSchema';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';

export const NotificationUncheckedCreateNestedManyWithoutCauserUserInputSchema: z.ZodType<Prisma.NotificationUncheckedCreateNestedManyWithoutCauserUserInput> = z.strictObject({
  create: z.union([ z.lazy(() => NotificationCreateWithoutCauserUserInputSchema), z.lazy(() => NotificationCreateWithoutCauserUserInputSchema).array(), z.lazy(() => NotificationUncheckedCreateWithoutCauserUserInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutCauserUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => NotificationCreateOrConnectWithoutCauserUserInputSchema), z.lazy(() => NotificationCreateOrConnectWithoutCauserUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => NotificationCreateManyCauserUserInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
});

export default NotificationUncheckedCreateNestedManyWithoutCauserUserInputSchema;
