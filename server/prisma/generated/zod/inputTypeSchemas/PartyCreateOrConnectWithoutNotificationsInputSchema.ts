import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyCreateWithoutNotificationsInputSchema } from './PartyCreateWithoutNotificationsInputSchema';
import { PartyUncheckedCreateWithoutNotificationsInputSchema } from './PartyUncheckedCreateWithoutNotificationsInputSchema';

export const PartyCreateOrConnectWithoutNotificationsInputSchema: z.ZodType<Prisma.PartyCreateOrConnectWithoutNotificationsInput> = z.strictObject({
  where: z.lazy(() => PartyWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => PartyCreateWithoutNotificationsInputSchema), z.lazy(() => PartyUncheckedCreateWithoutNotificationsInputSchema) ]),
});

export default PartyCreateOrConnectWithoutNotificationsInputSchema;
