import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyCountOutputTypeSelectSchema } from './PartyCountOutputTypeSelectSchema';

export const PartyCountOutputTypeArgsSchema: z.ZodType<Prisma.PartyCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => PartyCountOutputTypeSelectSchema).nullish(),
}).strict();

export default PartyCountOutputTypeSelectSchema;
