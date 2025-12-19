import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';
import { AccessoryUpdateWithoutOwnersInputSchema } from './AccessoryUpdateWithoutOwnersInputSchema';
import { AccessoryUncheckedUpdateWithoutOwnersInputSchema } from './AccessoryUncheckedUpdateWithoutOwnersInputSchema';

export const AccessoryUpdateWithWhereUniqueWithoutOwnersInputSchema: z.ZodType<Prisma.AccessoryUpdateWithWhereUniqueWithoutOwnersInput> = z.strictObject({
  where: z.lazy(() => AccessoryWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => AccessoryUpdateWithoutOwnersInputSchema), z.lazy(() => AccessoryUncheckedUpdateWithoutOwnersInputSchema) ]),
});

export default AccessoryUpdateWithWhereUniqueWithoutOwnersInputSchema;
