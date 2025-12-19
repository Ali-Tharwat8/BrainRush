import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyParticipantCreateManyInputSchema } from '../inputTypeSchemas/PartyParticipantCreateManyInputSchema'

export const PartyParticipantCreateManyAndReturnArgsSchema: z.ZodType<Prisma.PartyParticipantCreateManyAndReturnArgs> = z.object({
  data: z.union([ PartyParticipantCreateManyInputSchema, PartyParticipantCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default PartyParticipantCreateManyAndReturnArgsSchema;
