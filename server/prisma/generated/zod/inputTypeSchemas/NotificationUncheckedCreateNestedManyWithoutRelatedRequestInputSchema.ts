import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { NotificationCreateWithoutRelatedRequestInputSchema } from './NotificationCreateWithoutRelatedRequestInputSchema';
import { NotificationUncheckedCreateWithoutRelatedRequestInputSchema } from './NotificationUncheckedCreateWithoutRelatedRequestInputSchema';
import { NotificationCreateOrConnectWithoutRelatedRequestInputSchema } from './NotificationCreateOrConnectWithoutRelatedRequestInputSchema';
import { NotificationCreateManyRelatedRequestInputEnvelopeSchema } from './NotificationCreateManyRelatedRequestInputEnvelopeSchema';
import { NotificationWhereUniqueInputSchema } from './NotificationWhereUniqueInputSchema';

export const NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema: z.ZodType<Prisma.NotificationUncheckedCreateNestedManyWithoutRelatedRequestInput> = z.strictObject({
  create: z.union([ z.lazy(() => NotificationCreateWithoutRelatedRequestInputSchema), z.lazy(() => NotificationCreateWithoutRelatedRequestInputSchema).array(), z.lazy(() => NotificationUncheckedCreateWithoutRelatedRequestInputSchema), z.lazy(() => NotificationUncheckedCreateWithoutRelatedRequestInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => NotificationCreateOrConnectWithoutRelatedRequestInputSchema), z.lazy(() => NotificationCreateOrConnectWithoutRelatedRequestInputSchema).array() ]).optional(),
  createMany: z.lazy(() => NotificationCreateManyRelatedRequestInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => NotificationWhereUniqueInputSchema), z.lazy(() => NotificationWhereUniqueInputSchema).array() ]).optional(),
});

export default NotificationUncheckedCreateNestedManyWithoutRelatedRequestInputSchema;
