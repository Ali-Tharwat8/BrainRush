import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryCreateWithoutEquippersInputSchema } from './AccessoryCreateWithoutEquippersInputSchema';
import { AccessoryUncheckedCreateWithoutEquippersInputSchema } from './AccessoryUncheckedCreateWithoutEquippersInputSchema';
import { AccessoryCreateOrConnectWithoutEquippersInputSchema } from './AccessoryCreateOrConnectWithoutEquippersInputSchema';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';

export const AccessoryCreateNestedOneWithoutEquippersInputSchema: z.ZodType<Prisma.AccessoryCreateNestedOneWithoutEquippersInput> = z.strictObject({
  create: z.union([ z.lazy(() => AccessoryCreateWithoutEquippersInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutEquippersInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => AccessoryCreateOrConnectWithoutEquippersInputSchema).optional(),
  connect: z.lazy(() => AccessoryWhereUniqueInputSchema).optional(),
});

export default AccessoryCreateNestedOneWithoutEquippersInputSchema;
