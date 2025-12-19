import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';
import { AccessoryUpdateWithoutOwnersInputSchema } from './AccessoryUpdateWithoutOwnersInputSchema';
import { AccessoryUncheckedUpdateWithoutOwnersInputSchema } from './AccessoryUncheckedUpdateWithoutOwnersInputSchema';
import { AccessoryCreateWithoutOwnersInputSchema } from './AccessoryCreateWithoutOwnersInputSchema';
import { AccessoryUncheckedCreateWithoutOwnersInputSchema } from './AccessoryUncheckedCreateWithoutOwnersInputSchema';

export const AccessoryUpsertWithWhereUniqueWithoutOwnersInputSchema: z.ZodType<Prisma.AccessoryUpsertWithWhereUniqueWithoutOwnersInput> = z.strictObject({
  where: z.lazy(() => AccessoryWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => AccessoryUpdateWithoutOwnersInputSchema), z.lazy(() => AccessoryUncheckedUpdateWithoutOwnersInputSchema) ]),
  create: z.union([ z.lazy(() => AccessoryCreateWithoutOwnersInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutOwnersInputSchema) ]),
});

export default AccessoryUpsertWithWhereUniqueWithoutOwnersInputSchema;
