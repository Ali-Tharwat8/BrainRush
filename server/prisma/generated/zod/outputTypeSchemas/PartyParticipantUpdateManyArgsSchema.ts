import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyParticipantUpdateManyMutationInputSchema } from '../inputTypeSchemas/PartyParticipantUpdateManyMutationInputSchema'
import { PartyParticipantUncheckedUpdateManyInputSchema } from '../inputTypeSchemas/PartyParticipantUncheckedUpdateManyInputSchema'
import { PartyParticipantWhereInputSchema } from '../inputTypeSchemas/PartyParticipantWhereInputSchema'

export const PartyParticipantUpdateManyArgsSchema: z.ZodType<Prisma.PartyParticipantUpdateManyArgs> = z.object({
  data: z.union([ PartyParticipantUpdateManyMutationInputSchema, PartyParticipantUncheckedUpdateManyInputSchema ]),
  where: PartyParticipantWhereInputSchema.optional(), 
}).strict();

export default PartyParticipantUpdateManyArgsSchema;
