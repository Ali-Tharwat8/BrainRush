import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyParticipantSelectSchema } from '../inputTypeSchemas/PartyParticipantSelectSchema';
import { PartyParticipantIncludeSchema } from '../inputTypeSchemas/PartyParticipantIncludeSchema';

export const PartyParticipantArgsSchema: z.ZodType<Prisma.PartyParticipantDefaultArgs> = z.object({
  select: z.lazy(() => PartyParticipantSelectSchema).optional(),
  include: z.lazy(() => PartyParticipantIncludeSchema).optional(),
}).strict();

export default PartyParticipantArgsSchema;
