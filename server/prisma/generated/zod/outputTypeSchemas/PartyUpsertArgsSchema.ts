import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyIncludeSchema } from '../inputTypeSchemas/PartyIncludeSchema'
import { PartyWhereUniqueInputSchema } from '../inputTypeSchemas/PartyWhereUniqueInputSchema'
import { PartyCreateInputSchema } from '../inputTypeSchemas/PartyCreateInputSchema'
import { PartyUncheckedCreateInputSchema } from '../inputTypeSchemas/PartyUncheckedCreateInputSchema'
import { PartyUpdateInputSchema } from '../inputTypeSchemas/PartyUpdateInputSchema'
import { PartyUncheckedUpdateInputSchema } from '../inputTypeSchemas/PartyUncheckedUpdateInputSchema'
import { QuizPackArgsSchema } from "../outputTypeSchemas/QuizPackArgsSchema"
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { PartyParticipantFindManyArgsSchema } from "../outputTypeSchemas/PartyParticipantFindManyArgsSchema"
import { NotificationFindManyArgsSchema } from "../outputTypeSchemas/NotificationFindManyArgsSchema"
import { PartyCountOutputTypeArgsSchema } from "../outputTypeSchemas/PartyCountOutputTypeArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const PartySelectSchema: z.ZodType<Prisma.PartySelect> = z.object({
  roomCode: z.boolean().optional(),
  name: z.boolean().optional(),
  type: z.boolean().optional(),
  creationDate: z.boolean().optional(),
  gameType: z.boolean().optional(),
  status: z.boolean().optional(),
  quizPackId: z.boolean().optional(),
  creatorId: z.boolean().optional(),
  quizPack: z.union([z.boolean(),z.lazy(() => QuizPackArgsSchema)]).optional(),
  creator: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  participants: z.union([z.boolean(),z.lazy(() => PartyParticipantFindManyArgsSchema)]).optional(),
  notifications: z.union([z.boolean(),z.lazy(() => NotificationFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => PartyCountOutputTypeArgsSchema)]).optional(),
}).strict()

export const PartyUpsertArgsSchema: z.ZodType<Prisma.PartyUpsertArgs> = z.object({
  select: PartySelectSchema.optional(),
  include: z.lazy(() => PartyIncludeSchema).optional(),
  where: PartyWhereUniqueInputSchema, 
  create: z.union([ PartyCreateInputSchema, PartyUncheckedCreateInputSchema ]),
  update: z.union([ PartyUpdateInputSchema, PartyUncheckedUpdateInputSchema ]),
}).strict();

export default PartyUpsertArgsSchema;
