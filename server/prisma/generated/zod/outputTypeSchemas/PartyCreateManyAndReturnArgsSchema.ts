import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyCreateManyInputSchema } from '../inputTypeSchemas/PartyCreateManyInputSchema'

export const PartyCreateManyAndReturnArgsSchema: z.ZodType<Prisma.PartyCreateManyAndReturnArgs> = z.object({
  data: z.union([ PartyCreateManyInputSchema, PartyCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default PartyCreateManyAndReturnArgsSchema;
