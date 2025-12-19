import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryScalarWhereInputSchema } from './AccessoryScalarWhereInputSchema';
import { AccessoryUpdateManyMutationInputSchema } from './AccessoryUpdateManyMutationInputSchema';
import { AccessoryUncheckedUpdateManyWithoutAdderInputSchema } from './AccessoryUncheckedUpdateManyWithoutAdderInputSchema';

export const AccessoryUpdateManyWithWhereWithoutAdderInputSchema: z.ZodType<Prisma.AccessoryUpdateManyWithWhereWithoutAdderInput> = z.strictObject({
  where: z.lazy(() => AccessoryScalarWhereInputSchema),
  data: z.union([ z.lazy(() => AccessoryUpdateManyMutationInputSchema), z.lazy(() => AccessoryUncheckedUpdateManyWithoutAdderInputSchema) ]),
});

export default AccessoryUpdateManyWithWhereWithoutAdderInputSchema;
