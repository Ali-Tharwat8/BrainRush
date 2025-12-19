import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { AccessoryScalarWhereInputSchema } from './AccessoryScalarWhereInputSchema';
import { AccessoryUpdateManyMutationInputSchema } from './AccessoryUpdateManyMutationInputSchema';
import { AccessoryUncheckedUpdateManyWithoutOwnersInputSchema } from './AccessoryUncheckedUpdateManyWithoutOwnersInputSchema';

export const AccessoryUpdateManyWithWhereWithoutOwnersInputSchema: z.ZodType<Prisma.AccessoryUpdateManyWithWhereWithoutOwnersInput> = z.strictObject({
  where: z.lazy(() => AccessoryScalarWhereInputSchema),
  data: z.union([ z.lazy(() => AccessoryUpdateManyMutationInputSchema), z.lazy(() => AccessoryUncheckedUpdateManyWithoutOwnersInputSchema) ]),
});

export default AccessoryUpdateManyWithWhereWithoutOwnersInputSchema;
