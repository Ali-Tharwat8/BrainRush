import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AccessoryCountOutputTypeSelectSchema } from './AccessoryCountOutputTypeSelectSchema';

export const AccessoryCountOutputTypeArgsSchema: z.ZodType<Prisma.AccessoryCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => AccessoryCountOutputTypeSelectSchema).nullish(),
}).strict();

export default AccessoryCountOutputTypeSelectSchema;
