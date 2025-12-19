import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryUpdateWithoutEquippersInputSchema } from './AccessoryUpdateWithoutEquippersInputSchema';
import { AccessoryUncheckedUpdateWithoutEquippersInputSchema } from './AccessoryUncheckedUpdateWithoutEquippersInputSchema';
import { AccessoryCreateWithoutEquippersInputSchema } from './AccessoryCreateWithoutEquippersInputSchema';
import { AccessoryUncheckedCreateWithoutEquippersInputSchema } from './AccessoryUncheckedCreateWithoutEquippersInputSchema';
import { AccessoryWhereInputSchema } from './AccessoryWhereInputSchema';

export const AccessoryUpsertWithoutEquippersInputSchema: z.ZodType<Prisma.AccessoryUpsertWithoutEquippersInput> = z.strictObject({
  update: z.union([ z.lazy(() => AccessoryUpdateWithoutEquippersInputSchema), z.lazy(() => AccessoryUncheckedUpdateWithoutEquippersInputSchema) ]),
  create: z.union([ z.lazy(() => AccessoryCreateWithoutEquippersInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutEquippersInputSchema) ]),
  where: z.lazy(() => AccessoryWhereInputSchema).optional(),
});

export default AccessoryUpsertWithoutEquippersInputSchema;
