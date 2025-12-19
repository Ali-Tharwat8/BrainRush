import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { RequestUpdateWithoutNotificationsInputSchema } from './RequestUpdateWithoutNotificationsInputSchema';
import { RequestUncheckedUpdateWithoutNotificationsInputSchema } from './RequestUncheckedUpdateWithoutNotificationsInputSchema';
import { RequestCreateWithoutNotificationsInputSchema } from './RequestCreateWithoutNotificationsInputSchema';
import { RequestUncheckedCreateWithoutNotificationsInputSchema } from './RequestUncheckedCreateWithoutNotificationsInputSchema';
import { RequestWhereInputSchema } from './RequestWhereInputSchema';

export const RequestUpsertWithoutNotificationsInputSchema: z.ZodType<Prisma.RequestUpsertWithoutNotificationsInput> = z.strictObject({
  update: z.union([ z.lazy(() => RequestUpdateWithoutNotificationsInputSchema), z.lazy(() => RequestUncheckedUpdateWithoutNotificationsInputSchema) ]),
  create: z.union([ z.lazy(() => RequestCreateWithoutNotificationsInputSchema), z.lazy(() => RequestUncheckedCreateWithoutNotificationsInputSchema) ]),
  where: z.lazy(() => RequestWhereInputSchema).optional(),
});

export default RequestUpsertWithoutNotificationsInputSchema;
