import { z } from 'zod';
import type { Prisma } from '@prisma/client';

export const AccessoryCountOutputTypeSelectSchema: z.ZodType<Prisma.AccessoryCountOutputTypeSelect> = z.object({
  owners: z.boolean().optional(),
  equippers: z.boolean().optional(),
}).strict();

export default AccessoryCountOutputTypeSelectSchema;
