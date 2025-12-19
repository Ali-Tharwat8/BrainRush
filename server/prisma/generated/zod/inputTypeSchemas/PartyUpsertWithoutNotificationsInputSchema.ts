import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyUpdateWithoutNotificationsInputSchema } from './PartyUpdateWithoutNotificationsInputSchema';
import { PartyUncheckedUpdateWithoutNotificationsInputSchema } from './PartyUncheckedUpdateWithoutNotificationsInputSchema';
import { PartyCreateWithoutNotificationsInputSchema } from './PartyCreateWithoutNotificationsInputSchema';
import { PartyUncheckedCreateWithoutNotificationsInputSchema } from './PartyUncheckedCreateWithoutNotificationsInputSchema';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';

export const PartyUpsertWithoutNotificationsInputSchema: z.ZodType<Prisma.PartyUpsertWithoutNotificationsInput> = z.strictObject({
  update: z.union([ z.lazy(() => PartyUpdateWithoutNotificationsInputSchema), z.lazy(() => PartyUncheckedUpdateWithoutNotificationsInputSchema) ]),
  create: z.union([ z.lazy(() => PartyCreateWithoutNotificationsInputSchema), z.lazy(() => PartyUncheckedCreateWithoutNotificationsInputSchema) ]),
  where: z.lazy(() => PartyWhereInputSchema).optional(),
});

export default PartyUpsertWithoutNotificationsInputSchema;
