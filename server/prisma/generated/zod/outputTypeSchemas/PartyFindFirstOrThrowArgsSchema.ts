import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { PartyIncludeSchema } from '../inputTypeSchemas/PartyIncludeSchema'
import { PartyWhereInputSchema } from '../inputTypeSchemas/PartyWhereInputSchema'
import { PartyOrderByWithRelationInputSchema } from '../inputTypeSchemas/PartyOrderByWithRelationInputSchema'
import { PartyWhereUniqueInputSchema } from '../inputTypeSchemas/PartyWhereUniqueInputSchema'
import { PartyScalarFieldEnumSchema } from '../inputTypeSchemas/PartyScalarFieldEnumSchema'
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

export const PartyFindFirstOrThrowArgsSchema: z.ZodType<Prisma.PartyFindFirstOrThrowArgs> = z.object({
  select: PartySelectSchema.optional(),
  include: z.lazy(() => PartyIncludeSchema).optional(),
  where: PartyWhereInputSchema.optional(), 
  orderBy: z.union([ PartyOrderByWithRelationInputSchema.array(), PartyOrderByWithRelationInputSchema ]).optional(),
  cursor: PartyWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ PartyScalarFieldEnumSchema, PartyScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export default PartyFindFirstOrThrowArgsSchema;
