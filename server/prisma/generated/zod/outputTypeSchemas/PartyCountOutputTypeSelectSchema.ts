import { z } from 'zod';
import type { Prisma } from '@prisma/client';

export const PartyCountOutputTypeSelectSchema: z.ZodType<Prisma.PartyCountOutputTypeSelect> = z.object({
  participants: z.boolean().optional(),
  notifications: z.boolean().optional(),
}).strict();

export default PartyCountOutputTypeSelectSchema;
