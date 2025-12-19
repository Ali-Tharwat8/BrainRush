import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateWithoutRelatedRequestInputSchema } from './NotificationCreateWithoutRelatedRequestInputSchema';
import { NotificationUncheckedCreateWithoutRelatedRequestInputSchema } from './NotificationUncheckedCreateWithoutRelatedRequestInputSchema';
import { NotificationCreateOrConnectWithoutRelatedRequestInputSchema } from './NotificationCreateOrConnectWithoutRelatedRequestInputSchema';
import { NotificationUpsertWithWhereUniqueWithoutRelatedRequestInputSchema } from './NotificationUpsertWithWhereUniqueWithoutRelatedRequestInputSchema';
import { NotificationCreateManyRelatedRequestInputEnvelopeSchema } from './NotificationCreateManyRelatedRequestInputEnvelopeSchema';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithWhereUniqueWithoutRelatedRequestInputSchema } from './NotificationUpdateWithWhereUniqueWithoutRelatedRequestInputSchema';
import { NotificationUpdateManyWithWhereWithoutRelatedRequestInputSchema } from './NotificationUpdateManyWithWhereWithoutRelatedRequestInputSchema';
import { NotificationScalarWhereInputSchema } from './NotificationScalarWhereInputSchema';

export const NotificationUncheckedUpdateManyWithoutRelatedRequestNestedInputSchema: z.ZodType<Prisma.NotificationUncheckedUpdateManyWithoutRelatedRequestNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedRequestInputSchema), z.lazy(() => NotificationCreateWithoutRelatedRequestInputSchema).array(), z.lazy(() => NotificationUncheckedCreateWithoutRelatedRequestInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedRequestInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => NotificationCreateOrConnectWithoutRelatedRequestInputSchema), z.lazy(() => NotificationCreateOrConnectWithoutRelatedRequestInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => NotificationUpsertWithWhereUniqueWithoutRelatedRequestInputSchema), z.lazy(() => NotificationUpsertWithWhereUniqueWithoutRelatedRequestInputSchema).array() ]).optional(),
  createMany: z.lazy(() => NotificationCreateManyRelatedRequestInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => NotificationUpdateWithWhereUniqueWithoutRelatedRequestInputSchema), z.lazy(() => NotificationUpdateWithWhereUniqueWithoutRelatedRequestInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => NotificationUpdateManyWithWhereWithoutRelatedRequestInputSchema), z.lazy(() => NotificationUpdateManyWithWhereWithoutRelatedRequestInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => NotificationScalarWhereInputSchema), z.lazy(() => NotificationScalarWhereInputSchema).array() ]).optional(),
});

export default NotificationUncheckedUpdateManyWithoutRelatedRequestNestedInputSchema;
