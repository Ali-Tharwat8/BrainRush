import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryCreateWithoutEquippersInputSchema } from './AccessoryCreateWithoutEquippersInputSchema';
import { AccessoryUncheckedCreateWithoutEquippersInputSchema } from './AccessoryUncheckedCreateWithoutEquippersInputSchema';
import { AccessoryCreateOrConnectWithoutEquippersInputSchema } from './AccessoryCreateOrConnectWithoutEquippersInputSchema';
import { AccessoryUpsertWithoutEquippersInputSchema } from './AccessoryUpsertWithoutEquippersInputSchema';
import { AccessoryWhereInputSchema } from './AccessoryWhereInputSchema';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';
import { AccessoryUpdateToOneWithWhereWithoutEquippersInputSchema } from './AccessoryUpdateToOneWithWhereWithoutEquippersInputSchema';
import { AccessoryUpdateWithoutEquippersInputSchema } from './AccessoryUpdateWithoutEquippersInputSchema';
import { AccessoryUncheckedUpdateWithoutEquippersInputSchema } from './AccessoryUncheckedUpdateWithoutEquippersInputSchema';

export const AccessoryUpdateOneWithoutEquippersNestedInputSchema: z.ZodType<Prisma.AccessoryUpdateOneWithoutEquippersNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => AccessoryCreateWithoutEquippersInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutEquippersInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => AccessoryCreateOrConnectWithoutEquippersInputSchema).optional(),
  upsert: z.lazy(() => AccessoryUpsertWithoutEquippersInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => AccessoryWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => AccessoryWhereInputSchema) ]).optional(),
  connect: z.lazy(() => AccessoryWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => AccessoryUpdateToOneWithWhereWithoutEquippersInputSchema), z.lazy(() => AccessoryUpdateWithoutEquippersInputSchema), z.lazy(() => AccessoryUncheckedUpdateWithoutEquippersInputSchema) ]).optional(),
});

export default AccessoryUpdateOneWithoutEquippersNestedInputSchema;
