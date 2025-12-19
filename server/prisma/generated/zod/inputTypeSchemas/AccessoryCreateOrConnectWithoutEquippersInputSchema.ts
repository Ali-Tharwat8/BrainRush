import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';
import { AccessoryCreateWithoutEquippersInputSchema } from './AccessoryCreateWithoutEquippersInputSchema';
import { AccessoryUncheckedCreateWithoutEquippersInputSchema } from './AccessoryUncheckedCreateWithoutEquippersInputSchema';

export const AccessoryCreateOrConnectWithoutEquippersInputSchema: z.ZodType<Prisma.AccessoryCreateOrConnectWithoutEquippersInput> = z.strictObject({
  where: z.lazy(() => AccessoryWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => AccessoryCreateWithoutEquippersInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutEquippersInputSchema) ]),
});

export default AccessoryCreateOrConnectWithoutEquippersInputSchema;
