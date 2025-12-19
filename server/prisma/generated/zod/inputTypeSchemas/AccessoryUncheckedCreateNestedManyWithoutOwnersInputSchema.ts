import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryCreateWithoutOwnersInputSchema } from './AccessoryCreateWithoutOwnersInputSchema';
import { AccessoryUncheckedCreateWithoutOwnersInputSchema } from './AccessoryUncheckedCreateWithoutOwnersInputSchema';
import { AccessoryCreateOrConnectWithoutOwnersInputSchema } from './AccessoryCreateOrConnectWithoutOwnersInputSchema';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';

export const AccessoryUncheckedCreateNestedManyWithoutOwnersInputSchema: z.ZodType<Prisma.AccessoryUncheckedCreateNestedManyWithoutOwnersInput> = z.strictObject({
  create: z.union([ z.lazy(() => AccessoryCreateWithoutOwnersInputSchema), z.lazy(() => AccessoryCreateWithoutOwnersInputSchema).array(), z.lazy(() => AccessoryUncheckedCreateWithoutOwnersInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutOwnersInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AccessoryCreateOrConnectWithoutOwnersInputSchema), z.lazy(() => AccessoryCreateOrConnectWithoutOwnersInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => AccessoryWhereUniqueInputSchema), z.lazy(() => AccessoryWhereUniqueInputSchema).array() ]).optional(),
});

export default AccessoryUncheckedCreateNestedManyWithoutOwnersInputSchema;
