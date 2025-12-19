import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { PartyArgsSchema } from "../outputTypeSchemas/PartyArgsSchema"

export const PartyParticipantIncludeSchema: z.ZodType<Prisma.PartyParticipantInclude> = z.object({
  user: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  party: z.union([z.boolean(),z.lazy(() => PartyArgsSchema)]).optional(),
}).strict();

export default PartyParticipantIncludeSchema;
