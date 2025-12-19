import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';
import { AccessoryUpdateWithoutAdderInputSchema } from './AccessoryUpdateWithoutAdderInputSchema';
import { AccessoryUncheckedUpdateWithoutAdderInputSchema } from './AccessoryUncheckedUpdateWithoutAdderInputSchema';

export const AccessoryUpdateWithWhereUniqueWithoutAdderInputSchema: z.ZodType<Prisma.AccessoryUpdateWithWhereUniqueWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => AccessoryWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => AccessoryUpdateWithoutAdderInputSchema), z.lazy(() => AccessoryUncheckedUpdateWithoutAdderInputSchema) ]),
});

export default AccessoryUpdateWithWhereUniqueWithoutAdderInputSchema;
