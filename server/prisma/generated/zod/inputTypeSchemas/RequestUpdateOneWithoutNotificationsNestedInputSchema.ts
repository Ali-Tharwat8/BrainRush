import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestCreateWithoutNotificationsInputSchema } from './RequestCreateWithoutNotificationsInputSchema';
import { RequestUncheckedCreateWithoutNotificationsInputSchema } from './RequestUncheckedCreateWithoutNotificationsInputSchema';
import { RequestCreateOrConnectWithoutNotificationsInputSchema } from './RequestCreateOrConnectWithoutNotificationsInputSchema';
import { RequestUpsertWithoutNotificationsInputSchema } from './RequestUpsertWithoutNotificationsInputSchema';
import { RequestWhereInputSchema } from './RequestWhereInputSchema';
import { RequestWhereUniqueInputSchema } from './RequestWhereUniqueInputSchema';
import { RequestUpdateToOneWithWhereWithoutNotificationsInputSchema } from './RequestUpdateToOneWithWhereWithoutNotificationsInputSchema';
import { RequestUpdateWithoutNotificationsInputSchema } from './RequestUpdateWithoutNotificationsInputSchema';
import { RequestUncheckedUpdateWithoutNotificationsInputSchema } from './RequestUncheckedUpdateWithoutNotificationsInputSchema';

export const RequestUpdateOneWithoutNotificationsNestedInputSchema: z.ZodType<Prisma.RequestUpdateOneWithoutNotificationsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => RequestCreateWithoutNotificationsInputSchema), z.lazy(() => RequestUncheckedCreateWithoutNotificationsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => RequestCreateOrConnectWithoutNotificationsInputSchema).optional(),
  upsert: z.lazy(() => RequestUpsertWithoutNotificationsInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => RequestWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => RequestWhereInputSchema) ]).optional(),
  connect: z.lazy(() => RequestWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => RequestUpdateToOneWithWhereWithoutNotificationsInputSchema), z.lazy(() => RequestUpdateWithoutNotificationsInputSchema), z.lazy(() => RequestUncheckedUpdateWithoutNotificationsInputSchema) ]).optional(),
});

export default RequestUpdateOneWithoutNotificationsNestedInputSchema;
