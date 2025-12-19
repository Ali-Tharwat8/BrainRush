import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyCreateManyInputSchema } from '../inputTypeSchemas/PartyCreateManyInputSchema'

export const PartyCreateManyArgsSchema: z.ZodType<Prisma.PartyCreateManyArgs> = z.object({
  data: z.union([ PartyCreateManyInputSchema, PartyCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default PartyCreateManyArgsSchema;
