import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { NotificationIncludeSchema } from '../inputTypeSchemas/NotificationIncludeSchema'
import { NotificationWhereInputSchema } from '../inputTypeSchemas/NotificationWhereInputSchema'
import { NotificationOrderByWithRelationInputSchema } from '../inputTypeSchemas/NotificationOrderByWithRelationInputSchema'
import { NotificationWhereUniqueInputSchema } from '../inputTypeSchemas/NotificationWhereUniqueInputSchema'
import { NotificationScalarFieldEnumSchema } from '../inputTypeSchemas/NotificationScalarFieldEnumSchema'
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { PartyArgsSchema } from "../outputTypeSchemas/PartyArgsSchema"
import { ReportArgsSchema } from "../outputTypeSchemas/ReportArgsSchema"
import { RequestArgsSchema } from "../outputTypeSchemas/RequestArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const NotificationSelectSchema: z.ZodType<Prisma.NotificationSelect> = z.object({
  id: z.boolean().optional(),
  type: z.boolean().optional(),
  status: z.boolean().optional(),
  content: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  targetId: z.boolean().optional(),
  causerId: z.boolean().optional(),
  partyRoomCode: z.boolean().optional(),
  reportId: z.boolean().optional(),
  requestId: z.boolean().optional(),
  targetUser: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  causerUser: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  relatedParty: z.union([z.boolean(),z.lazy(() => PartyArgsSchema)]).optional(),
  relatedReport: z.union([z.boolean(),z.lazy(() => ReportArgsSchema)]).optional(),
  relatedRequest: z.union([z.boolean(),z.lazy(() => RequestArgsSchema)]).optional(),
}).strict()

export const NotificationFindFirstOrThrowArgsSchema: z.ZodType<Prisma.NotificationFindFirstOrThrowArgs> = z.object({
  select: NotificationSelectSchema.optional(),
  include: z.lazy(() => NotificationIncludeSchema).optional(),
  where: NotificationWhereInputSchema.optional(), 
  orderBy: z.union([ NotificationOrderByWithRelationInputSchema.array(), NotificationOrderByWithRelationInputSchema ]).optional(),
  cursor: NotificationWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ NotificationScalarFieldEnumSchema, NotificationScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export default NotificationFindFirstOrThrowArgsSchema;
