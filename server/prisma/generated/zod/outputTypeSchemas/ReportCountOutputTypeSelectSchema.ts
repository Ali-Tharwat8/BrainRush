import { z } from 'zod';
import type { Prisma } from '@prisma/client';

export const ReportCountOutputTypeSelectSchema: z.ZodType<Prisma.ReportCountOutputTypeSelect> = z.object({
  notifications: z.boolean().optional(),
}).strict();

export default ReportCountOutputTypeSelectSchema;
