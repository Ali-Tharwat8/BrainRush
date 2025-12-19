import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateWithoutRelatedPartyInputSchema } from './NotificationCreateWithoutRelatedPartyInputSchema';
import { NotificationUncheckedCreateWithoutRelatedPartyInputSchema } from './NotificationUncheckedCreateWithoutRelatedPartyInputSchema';
import { NotificationCreateOrConnectWithoutRelatedPartyInputSchema } from './NotificationCreateOrConnectWithoutRelatedPartyInputSchema';
import { NotificationUpsertWithWhereUniqueWithoutRelatedPartyInputSchema } from './NotificationUpsertWithWhereUniqueWithoutRelatedPartyInputSchema';
import { NotificationCreateManyRelatedPartyInputEnvelopeSchema } from './NotificationCreateManyRelatedPartyInputEnvelopeSchema';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';
import { NotificationUpdateWithWhereUniqueWithoutRelatedPartyInputSchema } from './NotificationUpdateWithWhereUniqueWithoutRelatedPartyInputSchema';
import { NotificationUpdateManyWithWhereWithoutRelatedPartyInputSchema } from './NotificationUpdateManyWithWhereWithoutRelatedPartyInputSchema';
import { NotificationScalarWhereInputSchema } from './NotificationScalarWhereInputSchema';

export const NotificationUncheckedUpdateManyWithoutRelatedPartyNestedInputSchema: z.ZodType<Prisma.NotificationUncheckedUpdateManyWithoutRelatedPartyNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedPartyInputSchema), z.lazy(() => NotificationCreateWithoutRelatedPartyInputSchema).array(), z.lazy(() => NotificationUncheckedCreateWithoutRelatedPartyInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedPartyInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => NotificationCreateOrConnectWithoutRelatedPartyInputSchema), z.lazy(() => NotificationCreateOrConnectWithoutRelatedPartyInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => NotificationUpsertWithWhereUniqueWithoutRelatedPartyInputSchema), z.lazy(() => NotificationUpsertWithWhereUniqueWithoutRelatedPartyInputSchema).array() ]).optional(),
  createMany: z.lazy(() => NotificationCreateManyRelatedPartyInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => NotificationUpdateWithWhereUniqueWithoutRelatedPartyInputSchema), z.lazy(() => NotificationUpdateWithWhereUniqueWithoutRelatedPartyInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => NotificationUpdateManyWithWhereWithoutRelatedPartyInputSchema), z.lazy(() => NotificationUpdateManyWithWhereWithoutRelatedPartyInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => NotificationScalarWhereInputSchema), z.lazy(() => NotificationScalarWhereInputSchema).array() ]).optional(),
});

export default NotificationUncheckedUpdateManyWithoutRelatedPartyNestedInputSchema;
