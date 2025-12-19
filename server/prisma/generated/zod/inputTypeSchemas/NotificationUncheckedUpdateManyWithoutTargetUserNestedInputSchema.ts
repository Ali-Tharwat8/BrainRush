import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateWithoutTargetUserInputSchema } from './NotificationCreateWithoutTargetUserInputSchema';
import { NotificationUncheckedCreateWithoutTargetUserInputSchema } from './NotificationUncheckedCreateWithoutTargetUserInputSchema';
import { NotificationCreateOrConnectWithoutTargetUserInputSchema } from './NotificationCreateOrConnectWithoutTargetUserInputSchema';
import { NotificationUpsertWithWhereUniqueWithoutTargetUserInputSchema } from './NotificationUpsertWithWhereUniqueWithoutTargetUserInputSchema';
import { NotificationCreateManyTargetUserInputEnvelopeSchema } from './NotificationCreateManyTargetUserInputEnvelopeSchema';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithWhereUniqueWithoutTargetUserInputSchema } from './NotificationUpdateWithWhereUniqueWithoutTargetUserInputSchema';
import { NotificationUpdateManyWithWhereWithoutTargetUserInputSchema } from './NotificationUpdateManyWithWhereWithoutTargetUserInputSchema';
import { NotificationScalarWhereInputSchema } from './NotificationScalarWhereInputSchema';

export const NotificationUncheckedUpdateManyWithoutTargetUserNestedInputSchema: z.ZodType<Prisma.NotificationUncheckedUpdateManyWithoutTargetUserNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => NotificationCreateWithoutTargetUserInputSchema), z.lazy(() => NotificationCreateWithoutTargetUserInputSchema).array(), z.lazy(() => NotificationUncheckedCreateWithoutTargetUserInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutTargetUserInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => NotificationCreateOrConnectWithoutTargetUserInputSchema), z.lazy(() => NotificationCreateOrConnectWithoutTargetUserInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => NotificationUpsertWithWhereUniqueWithoutTargetUserInputSchema), z.lazy(() => NotificationUpsertWithWhereUniqueWithoutTargetUserInputSchema).array() ]).optional(),
  createMany: z.lazy(() => NotificationCreateManyTargetUserInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => NotificationUpdateWithWhereUniqueWithoutTargetUserInputSchema), z.lazy(() => NotificationUpdateWithWhereUniqueWithoutTargetUserInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => NotificationUpdateManyWithWhereWithoutTargetUserInputSchema), z.lazy(() => NotificationUpdateManyWithWhereWithoutTargetUserInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => NotificationScalarWhereInputSchema), z.lazy(() => NotificationScalarWhereInputSchema).array() ]).optional(),
});

export default NotificationUncheckedUpdateManyWithoutTargetUserNestedInputSchema;
