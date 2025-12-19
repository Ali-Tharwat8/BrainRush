import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateWithoutCauserUserInputSchema } from './NotificationCreateWithoutCauserUserInputSchema';
import { NotificationUncheckedCreateWithoutCauserUserInputSchema } from './NotificationUncheckedCreateWithoutCauserUserInputSchema';
import { NotificationCreateOrConnectWithoutCauserUserInputSchema } from './NotificationCreateOrConnectWithoutCauserUserInputSchema';
import { NotificationUpsertWithWhereUniqueWithoutCauserUserInputSchema } from './NotificationUpsertWithWhereUniqueWithoutCauserUserInputSchema';
import { NotificationCreateManyCauserUserInputEnvelopeSchema } from './NotificationCreateManyCauserUserInputEnvelopeSchema';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithWhereUniqueWithoutCauserUserInputSchema } from './NotificationUpdateWithWhereUniqueWithoutCauserUserInputSchema';
import { NotificationUpdateManyWithWhereWithoutCauserUserInputSchema } from './NotificationUpdateManyWithWhereWithoutCauserUserInputSchema';
import { NotificationScalarWhereInputSchema } from './NotificationScalarWhereInputSchema';

export const NotificationUncheckedUpdateManyWithoutCauserUserNestedInputSchema: z.ZodType<Prisma.NotificationUncheckedUpdateManyWithoutCauserUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => NotificationCreateWithoutCauserUserInputSchema), z.lazy(() => NotificationCreateWithoutCauserUserInputSchema).array(), z.lazy(() => NotificationUncheckedCreateWithoutCauserUserInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutCauserUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => NotificationCreateOrConnectWithoutCauserUserInputSchema), z.lazy(() => NotificationCreateOrConnectWithoutCauserUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => NotificationUpsertWithWhereUniqueWithoutCauserUserInputSchema), z.lazy(() => NotificationUpsertWithWhereUniqueWithoutCauserUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => NotificationCreateManyCauserUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => NotificationUpdateWithWhereUniqueWithoutCauserUserInputSchema), z.lazy(() => NotificationUpdateWithWhereUniqueWithoutCauserUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => NotificationUpdateManyWithWhereWithoutCauserUserInputSchema), z.lazy(() => NotificationUpdateManyWithWhereWithoutCauserUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => NotificationScalarWhereInputSchema), z.lazy(() => NotificationScalarWhereInputSchema).array() ]).optional(),
});

export default NotificationUncheckedUpdateManyWithoutCauserUserNestedInputSchema;
