import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereInputSchema } from './AccessoryWhereInputSchema';
import { AccessoryUpdateWithoutEquippersInputSchema } from './AccessoryUpdateWithoutEquippersInputSchema';
import { AccessoryUncheckedUpdateWithoutEquippersInputSchema } from './AccessoryUncheckedUpdateWithoutEquippersInputSchema';

export const AccessoryUpdateToOneWithWhereWithoutEquippersInputSchema: z.ZodType<Prisma.AccessoryUpdateToOneWithWhereWithoutEquippersInput> = z.strictObject({
  where: z.lazy(() => AccessoryWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => AccessoryUpdateWithoutEquippersInputSchema), z.lazy(() => AccessoryUncheckedUpdateWithoutEquippersInputSchema) ]),
});

export default AccessoryUpdateToOneWithWhereWithoutEquippersInputSchema;
