import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyParticipantWhereInputSchema } from '../inputTypeSchemas/PartyParticipantWhereInputSchema'

export const PartyParticipantDeleteManyArgsSchema: z.ZodType<Prisma.PartyParticipantDeleteManyArgs> = z.object({
  where: PartyParticipantWhereInputSchema.optional(), 
}).strict();

export default PartyParticipantDeleteManyArgsSchema;
