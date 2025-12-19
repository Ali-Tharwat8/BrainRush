import { z } from 'zod';
import type { Prisma } from '@prisma/client';

export const RequestCountOutputTypeSelectSchema: z.ZodType<Prisma.RequestCountOutputTypeSelect> = z.object({
  notifications: z.boolean().optional(),
}).strict();

export default RequestCountOutputTypeSelectSchema;
