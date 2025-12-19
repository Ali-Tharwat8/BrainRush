import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';
import { AccessoryCreateWithoutAdderInputSchema } from './AccessoryCreateWithoutAdderInputSchema';
import { AccessoryUncheckedCreateWithoutAdderInputSchema } from './AccessoryUncheckedCreateWithoutAdderInputSchema';

export const AccessoryCreateOrConnectWithoutAdderInputSchema: z.ZodType<Prisma.AccessoryCreateOrConnectWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => AccessoryWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => AccessoryCreateWithoutAdderInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutAdderInputSchema) ]),
});

export default AccessoryCreateOrConnectWithoutAdderInputSchema;
