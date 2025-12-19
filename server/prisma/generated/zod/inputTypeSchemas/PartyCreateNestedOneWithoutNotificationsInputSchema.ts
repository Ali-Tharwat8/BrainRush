import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateWithoutNotificationsInputSchema } from './PartyCreateWithoutNotificationsInputSchema';
import { PartyUncheckedCreateWithoutNotificationsInputSchema } from './PartyUncheckedCreateWithoutNotificationsInputSchema';
import { PartyCreateOrConnectWithoutNotificationsInputSchema } from './PartyCreateOrConnectWithoutNotificationsInputSchema';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';

export const PartyCreateNestedOneWithoutNotificationsInputSchema: z.ZodType<Prisma.PartyCreateNestedOneWithoutNotificationsInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyCreateWithoutNotificationsInputSchema), z.lazy(() => PartyUncheckedCreateWithoutNotificationsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => PartyCreateOrConnectWithoutNotificationsInputSchema).optional(),
  connect: z.lazy(() => PartyWhereUniqueInputSchema).optional(),
});

export default PartyCreateNestedOneWithoutNotificationsInputSchema;
