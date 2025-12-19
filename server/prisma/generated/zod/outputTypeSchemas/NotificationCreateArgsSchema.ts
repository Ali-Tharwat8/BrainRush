import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { NotificationIncludeSchema } from '../inputTypeSchemas/NotificationIncludeSchema'
import { NotificationCreateInputSchema } from '../inputTypeSchemas/NotificationCreateInputSchema'
import { NotificationUncheckedCreateInputSchema } from '../inputTypeSchemas/NotificationUncheckedCreateInputSchema'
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

export const NotificationCreateArgsSchema: z.ZodType<Prisma.NotificationCreateArgs> = z.object({
  select: NotificationSelectSchema.optional(),
  include: z.lazy(() => NotificationIncludeSchema).optional(),
  data: z.union([ NotificationCreateInputSchema, NotificationUncheckedCreateInputSchema ]),
}).strict();

export default NotificationCreateArgsSchema;
