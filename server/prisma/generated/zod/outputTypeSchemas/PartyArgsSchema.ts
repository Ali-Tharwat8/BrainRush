import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartySelectSchema } from '../inputTypeSchemas/PartySelectSchema';
import { PartyIncludeSchema } from '../inputTypeSchemas/PartyIncludeSchema';

export const PartyArgsSchema: z.ZodType<Prisma.PartyDefaultArgs> = z.object({
  select: z.lazy(() => PartySelectSchema).optional(),
  include: z.lazy(() => PartyIncludeSchema).optional(),
}).strict();

export default PartyArgsSchema;
