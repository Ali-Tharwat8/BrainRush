import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';
import { AccessoryCreateWithoutOwnersInputSchema } from './AccessoryCreateWithoutOwnersInputSchema';
import { AccessoryUncheckedCreateWithoutOwnersInputSchema } from './AccessoryUncheckedCreateWithoutOwnersInputSchema';

export const AccessoryCreateOrConnectWithoutOwnersInputSchema: z.ZodType<Prisma.AccessoryCreateOrConnectWithoutOwnersInput> = z.strictObject({
  where: z.lazy(() => AccessoryWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => AccessoryCreateWithoutOwnersInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutOwnersInputSchema) ]),
});

export default AccessoryCreateOrConnectWithoutOwnersInputSchema;
