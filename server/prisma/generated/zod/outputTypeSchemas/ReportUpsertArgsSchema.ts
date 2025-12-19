import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { ReportIncludeSchema } from '../inputTypeSchemas/ReportIncludeSchema'
import { ReportWhereUniqueInputSchema } from '../inputTypeSchemas/ReportWhereUniqueInputSchema'
import { ReportCreateInputSchema } from '../inputTypeSchemas/ReportCreateInputSchema'
import { ReportUncheckedCreateInputSchema } from '../inputTypeSchemas/ReportUncheckedCreateInputSchema'
import { ReportUpdateInputSchema } from '../inputTypeSchemas/ReportUpdateInputSchema'
import { ReportUncheckedUpdateInputSchema } from '../inputTypeSchemas/ReportUncheckedUpdateInputSchema'
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { NotificationFindManyArgsSchema } from "../outputTypeSchemas/NotificationFindManyArgsSchema"
import { ReportCountOutputTypeArgsSchema } from "../outputTypeSchemas/ReportCountOutputTypeArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const ReportSelectSchema: z.ZodType<Prisma.ReportSelect> = z.object({
  id: z.boolean().optional(),
  status: z.boolean().optional(),
  content: z.boolean().optional(),
  creationDate: z.boolean().optional(),
  reportedId: z.boolean().optional(),
  reporterId: z.boolean().optional(),
  reported: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  reporter: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  notifications: z.union([z.boolean(),z.lazy(() => NotificationFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ReportCountOutputTypeArgsSchema)]).optional(),
}).strict()

export const ReportUpsertArgsSchema: z.ZodType<Prisma.ReportUpsertArgs> = z.object({
  select: ReportSelectSchema.optional(),
  include: z.lazy(() => ReportIncludeSchema).optional(),
  where: ReportWhereUniqueInputSchema, 
  create: z.union([ ReportCreateInputSchema, ReportUncheckedCreateInputSchema ]),
  update: z.union([ ReportUpdateInputSchema, ReportUncheckedUpdateInputSchema ]),
}).strict();

export default ReportUpsertArgsSchema;
