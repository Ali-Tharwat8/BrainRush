import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryCreateWithoutAdderInputSchema } from './AccessoryCreateWithoutAdderInputSchema';
import { AccessoryUncheckedCreateWithoutAdderInputSchema } from './AccessoryUncheckedCreateWithoutAdderInputSchema';
import { AccessoryCreateOrConnectWithoutAdderInputSchema } from './AccessoryCreateOrConnectWithoutAdderInputSchema';
import { AccessoryCreateManyAdderInputEnvelopeSchema } from './AccessoryCreateManyAdderInputEnvelopeSchema';
import { AccessoryWhereUniqueInputSchema } from './AccessoryWhereUniqueInputSchema';

export const AccessoryUncheckedCreateNestedManyWithoutAdderInputSchema: z.ZodType<Prisma.AccessoryUncheckedCreateNestedManyWithoutAdderInput> = z.strictObject({
  create: z.union([ z.lazy(() => AccessoryCreateWithoutAdderInputSchema), z.lazy(() => AccessoryCreateWithoutAdderInputSchema).array(), z.lazy(() => AccessoryUncheckedCreateWithoutAdderInputSchema), z.lazy(() => AccessoryUncheckedCreateWithoutAdderInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => AccessoryCreateOrConnectWithoutAdderInputSchema), z.lazy(() => AccessoryCreateOrConnectWithoutAdderInputSchema).array() ]).optional(),
  createMany: z.lazy(() => AccessoryCreateManyAdderInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => AccessoryWhereUniqueInputSchema), z.lazy(() => AccessoryWhereUniqueInputSchema).array() ]).optional(),
});

export default AccessoryUncheckedCreateNestedManyWithoutAdderInputSchema;
