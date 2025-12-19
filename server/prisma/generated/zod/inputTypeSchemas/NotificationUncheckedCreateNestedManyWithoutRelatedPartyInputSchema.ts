import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateWithoutRelatedPartyInputSchema } from './NotificationCreateWithoutRelatedPartyInputSchema';
import { NotificationUncheckedCreateWithoutRelatedPartyInputSchema } from './NotificationUncheckedCreateWithoutRelatedPartyInputSchema';
import { NotificationCreateOrConnectWithoutRelatedPartyInputSchema } from './NotificationCreateOrConnectWithoutRelatedPartyInputSchema';
import { NotificationCreateManyRelatedPartyInputEnvelopeSchema } from './NotificationCreateManyRelatedPartyInputEnvelopeSchema';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';

export const NotificationUncheckedCreateNestedManyWithoutRelatedPartyInputSchema: z.ZodType<Prisma.NotificationUncheckedCreateNestedManyWithoutRelatedPartyInput> = z.strictObject({
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedPartyInputSchema), z.lazy(() => NotificationCreateWithoutRelatedPartyInputSchema).array(), z.lazy(() => NotificationUncheckedCreateWithoutRelatedPartyInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedPartyInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => NotificationCreateOrConnectWithoutRelatedPartyInputSchema), z.lazy(() => NotificationCreateOrConnectWithoutRelatedPartyInputSchema).array() ]).optional(),
  createMany: z.lazy(() => NotificationCreateManyRelatedPartyInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
});

export default NotificationUncheckedCreateNestedManyWithoutRelatedPartyInputSchema;
