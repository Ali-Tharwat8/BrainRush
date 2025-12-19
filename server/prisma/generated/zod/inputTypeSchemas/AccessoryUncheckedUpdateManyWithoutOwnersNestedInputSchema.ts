import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryCreateWithoutOwnersInputSchema } from './AccessoryCreateWithoutOwnersInputSchema';
import { AccessoryUncheckedCreateWithoutOwnersInputSchema } from './AccessoryUncheckedCreateWithoutOwnersInputSchema';
import { AccessoryCreateOrConnectWithoutOwnersInputSchema } from './AccessoryCreateOrConnectWithoutOwnersInputSchema';
import { AccessoryUpsertWithWhereUniqueWithoutOwnersInputSchema } from './AccessoryUpsertWithWhereUniqueWithoutOwnersInputSchema';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';
import { AccessoryUpdateWithWhereUniqueWithoutOwnersInputSchema } from './AccessoryUpdateWithWhereUniqueWithoutOwnersInputSchema';
import { AccessoryUpdateManyWithWhereWithoutOwnersInputSchema } from './AccessoryUpdateManyWithWhereWithoutOwnersInputSchema';
import { AccessoryScalarWhereInputSchema } from './AccessoryScalarWhereInputSchema';

export const AccessoryUncheckedUpdateManyWithoutOwnersNestedInputSchema: z.ZodType<Prisma.AccessoryUncheckedUpdateManyWithoutOwnersNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => AccessoryCreateWithoutOwnersInputSchema), z.lazy(() => AccessoryCreateWithoutOwnersInputSchema).array(), z.lazy(() => AccessoryUncheckedCreateWithoutOwnersInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutOwnersInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AccessoryCreateOrConnectWithoutOwnersInputSchema), z.lazy(() => AccessoryCreateOrConnectWithoutOwnersInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => AccessoryUpsertWithWhereUniqueWithoutOwnersInputSchema), z.lazy(() => AccessoryUpsertWithWhereUniqueWithoutOwnersInputSchema).array() ]).optional(),
  set: z.union([ z.lazy(() => AccessoryWhereUniqueInputSchema), z.lazy(() => AccessoryWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => AccessoryWhereUniqueInputSchema), z.lazy(() => AccessoryWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => AccessoryWhereUniqueInputSchema), z.lazy(() => AccessoryWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => AccessoryWhereUniqueInputSchema), z.lazy(() => AccessoryWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => AccessoryUpdateWithWhereUniqueWithoutOwnersInputSchema), z.lazy(() => AccessoryUpdateWithWhereUniqueWithoutOwnersInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => AccessoryUpdateManyWithWhereWithoutOwnersInputSchema), z.lazy(() => AccessoryUpdateManyWithWhereWithoutOwnersInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => AccessoryScalarWhereInputSchema), z.lazy(() => AccessoryScalarWhereInputSchema).array() ]).optional(),
});

export default AccessoryUncheckedUpdateManyWithoutOwnersNestedInputSchema;
