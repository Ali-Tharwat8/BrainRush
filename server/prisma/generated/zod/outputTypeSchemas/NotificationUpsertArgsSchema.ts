import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { NotificationIncludeSchema } from '../inputTypeSchemas/NotificationIncludeSchema'
import { NotificationWhereUniqueInputSchema } from '../inputTypeSchemas/NotificationWhereUniqueInputSchema'
import { NotificationCreateInputSchema } from '../inputTypeSchemas/NotificationCreateInputSchema'
import { NotificationUncheckedCreateInputSchema } from '../inputTypeSchemas/NotificationUncheckedCreateInputSchema'
import { NotificationUpdateInputSchema } from '../inputTypeSchemas/NotificationUpdateInputSchema'
import { NotificationUncheckedUpdateInputSchema } from '../inputTypeSchemas/NotificationUncheckedUpdateInputSchema'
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

export const NotificationUpsertArgsSchema: z.ZodType<Prisma.NotificationUpsertArgs> = z.object({
  select: NotificationSelectSchema.optional(),
  include: z.lazy(() => NotificationIncludeSchema).optional(),
  where: NotificationWhereUniqueInputSchema, 
  create: z.union([ NotificationCreateInputSchema, NotificationUncheckedCreateInputSchema ]),
  update: z.union([ NotificationUpdateInputSchema, NotificationUncheckedUpdateInputSchema ]),
}).strict();

export default NotificationUpsertArgsSchema;
