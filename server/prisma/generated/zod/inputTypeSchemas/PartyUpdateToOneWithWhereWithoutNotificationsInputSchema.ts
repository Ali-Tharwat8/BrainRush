import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyWhereInputSchema } from './PartyWhereInputSchema';
import { PartyUpdateWithoutNotificationsInputSchema } from './PartyUpdateWithoutNotificationsInputSchema';
import { PartyUncheckedUpdateWithoutNotificationsInputSchema } from './PartyUncheckedUpdateWithoutNotificationsInputSchema';

export const PartyUpdateToOneWithWhereWithoutNotificationsInputSchema: z.ZodType<Prisma.PartyUpdateToOneWithWhereWithoutNotificationsInput> = z.strictObject({
  where: z.lazy(() => PartyWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => PartyUpdateWithoutNotificationsInputSchema), z.lazy(() => PartyUncheckedUpdateWithoutNotificationsInputSchema) ]),
});

export default PartyUpdateToOneWithWhereWithoutNotificationsInputSchema;
