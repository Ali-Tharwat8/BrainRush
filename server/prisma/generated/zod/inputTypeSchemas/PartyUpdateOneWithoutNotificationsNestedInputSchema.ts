import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyCreateWithoutNotificationsInputSchema } from './PartyCreateWithoutNotificationsInputSchema';
import { PartyUncheckedCreateWithoutNotificationsInputSchema } from './PartyUncheckedCreateWithoutNotificationsInputSchema';
import { PartyCreateOrConnectWithoutNotificationsInputSchema } from './PartyCreateOrConnectWithoutNotificationsInputSchema';
import { PartyUpsertWithoutNotificationsInputSchema } from './PartyUpsertWithoutNotificationsInputSchema';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';
import { PartyWhereUniqueInputSchema } from './PartyWhereUniqueInputSchema';
import { PartyUpdateToOneWithWhereWithoutNotificationsInputSchema } from './PartyUpdateToOneWithWhereWithoutNotificationsInputSchema';
import { PartyUpdateWithoutNotificationsInputSchema } from './PartyUpdateWithoutNotificationsInputSchema';
import { PartyUncheckedUpdateWithoutNotificationsInputSchema } from './PartyUncheckedUpdateWithoutNotificationsInputSchema';

export const PartyUpdateOneWithoutNotificationsNestedInputSchema: z.ZodType<Prisma.PartyUpdateOneWithoutNotificationsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => PartyCreateWithoutNotificationsInputSchema), z.lazy(() => PartyUncheckedCreateWithoutNotificationsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => PartyCreateOrConnectWithoutNotificationsInputSchema).optional(),
  upsert: z.lazy(() => PartyUpsertWithoutNotificationsInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => PartyWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => PartyWhereInputSchema) ]).optional(),
  connect: z.lazy(() => PartyWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => PartyUpdateToOneWithWhereWithoutNotificationsInputSchema), z.lazy(() => PartyUpdateWithoutNotificationsInputSchema), z.lazy(() => PartyUncheckedUpdateWithoutNotificationsInputSchema) ]).optional(),
});

export default PartyUpdateOneWithoutNotificationsNestedInputSchema;
