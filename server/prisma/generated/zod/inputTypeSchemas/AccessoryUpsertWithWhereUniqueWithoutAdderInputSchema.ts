import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';
import { AccessoryUpdateWithoutAdderInputSchema } from './AccessoryUpdateWithoutAdderInputSchema';
import { AccessoryUncheckedUpdateWithoutAdderInputSchema } from './AccessoryUncheckedUpdateWithoutAdderInputSchema';
import { AccessoryCreateWithoutAdderInputSchema } from './AccessoryCreateWithoutAdderInputSchema';
import { AccessoryUncheckedCreateWithoutAdderInputSchema } from './AccessoryUncheckedCreateWithoutAdderInputSchema';

export const AccessoryUpsertWithWhereUniqueWithoutAdderInputSchema: z.ZodType<Prisma.AccessoryUpsertWithWhereUniqueWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => AccessoryWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => AccessoryUpdateWithoutAdderInputSchema), z.lazy(() => AccessoryUncheckedUpdateWithoutAdderInputSchema) ]),
  create: z.union([ z.lazy(() => AccessoryCreateWithoutAdderInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutAdderInputSchema) ]),
});

export default AccessoryUpsertWithWhereUniqueWithoutAdderInputSchema;
