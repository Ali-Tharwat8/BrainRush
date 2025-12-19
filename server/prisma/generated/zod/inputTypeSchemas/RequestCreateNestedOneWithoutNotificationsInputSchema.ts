import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestCreateWithoutNotificationsInputSchema } from './RequestCreateWithoutNotificationsInputSchema';
import { RequestUncheckedCreateWithoutNotificationsInputSchema } from './RequestUncheckedCreateWithoutNotificationsInputSchema';
import { RequestCreateOrConnectWithoutNotificationsInputSchema } from './RequestCreateOrConnectWithoutNotificationsInputSchema';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';

export const RequestCreateNestedOneWithoutNotificationsInputSchema: z.ZodType<Prisma.RequestCreateNestedOneWithoutNotificationsInput> = z.strictObject({
  create: z.union([ z.lazy(() => RequestCreateWithoutNotificationsInputSchema), z.lazy(() => RequestUncheckedCreateWithoutNotificationsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => RequestCreateOrConnectWithoutNotificationsInputSchema).optional(),
  connect: z.lazy(() => RequestWhereUniqueInputSchema).optional(),
});

export default RequestCreateNestedOneWithoutNotificationsInputSchema;
