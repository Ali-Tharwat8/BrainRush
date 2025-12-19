import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackArgsSchema } from "../outputTypeSchemas/QuizPackArgsSchema"
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { PartyParticipantFindManyArgsSchema } from "../outputTypeSchemas/PartyParticipantFindManyArgsSchema"
import { NotificationFindManyArgsSchema } from "../outputTypeSchemas/NotificationFindManyArgsSchema"
import { PartyCountOutputTypeArgsSchema } from "../outputTypeSchemas/PartyCountOutputTypeArgsSchema"

export const PartyIncludeSchema: z.ZodType<Prisma.PartyInclude> = z.object({
  quizPack: z.union([z.boolean(),z.lazy(() => QuizPackArgsSchema)]).optional(),
  creator: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  participants: z.union([z.boolean(),z.lazy(() => PartyParticipantFindManyArgsSchema)]).optional(),
  notifications: z.union([z.boolean(),z.lazy(() => NotificationFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => PartyCountOutputTypeArgsSchema)]).optional(),
}).strict();

export default PartyIncludeSchema;
