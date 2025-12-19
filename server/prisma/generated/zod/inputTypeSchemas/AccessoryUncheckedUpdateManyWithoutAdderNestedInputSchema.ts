import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryCreateWithoutAdderInputSchema } from './AccessoryCreateWithoutAdderInputSchema';
import { AccessoryUncheckedCreateWithoutAdderInputSchema } from './AccessoryUncheckedCreateWithoutAdderInputSchema';
import { AccessoryCreateOrConnectWithoutAdderInputSchema } from './AccessoryCreateOrConnectWithoutAdderInputSchema';
import { AccessoryUpsertWithWhereUniqueWithoutAdderInputSchema } from './AccessoryUpsertWithWhereUniqueWithoutAdderInputSchema';
import { AccessoryCreateManyAdderInputEnvelopeSchema } from './AccessoryCreateManyAdderInputEnvelopeSchema';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';
import { AccessoryUpdateWithWhereUniqueWithoutAdderInputSchema } from './AccessoryUpdateWithWhereUniqueWithoutAdderInputSchema';
import { AccessoryUpdateManyWithWhereWithoutAdderInputSchema } from './AccessoryUpdateManyWithWhereWithoutAdderInputSchema';
import { AccessoryScalarWhereInputSchema } from './AccessoryScalarWhereInputSchema';

export const AccessoryUncheckedUpdateManyWithoutAdderNestedInputSchema: z.ZodType<Prisma.AccessoryUncheckedUpdateManyWithoutAdderNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => AccessoryCreateWithoutAdderInputSchema), z.lazy(() => AccessoryCreateWithoutAdderInputSchema).array(), z.lazy(() => AccessoryUncheckedCreateWithoutAdderInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutAdderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AccessoryCreateOrConnectWithoutAdderInputSchema), z.lazy(() => AccessoryCreateOrConnectWithoutAdderInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => AccessoryUpsertWithWhereUniqueWithoutAdderInputSchema), z.lazy(() => AccessoryUpsertWithWhereUniqueWithoutAdderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => AccessoryCreateManyAdderInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => AccessoryWhereUniqueInputSchema), z.lazy(() => AccessoryWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => AccessoryWhereUniqueInputSchema), z.lazy(() => AccessoryWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => AccessoryWhereUniqueInputSchema), z.lazy(() => AccessoryWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => AccessoryWhereUniqueInputSchema), z.lazy(() => AccessoryWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => AccessoryUpdateWithWhereUniqueWithoutAdderInputSchema), z.lazy(() => AccessoryUpdateWithWhereUniqueWithoutAdderInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => AccessoryUpdateManyWithWhereWithoutAdderInputSchema), z.lazy(() => AccessoryUpdateManyWithWhereWithoutAdderInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => AccessoryScalarWhereInputSchema), z.lazy(() => AccessoryScalarWhereInputSchema).array() ]).optional(),
});

export default AccessoryUncheckedUpdateManyWithoutAdderNestedInputSchema;
