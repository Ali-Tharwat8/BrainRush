import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { ReportIncludeSchema } from '../inputTypeSchemas/ReportIncludeSchema'
import { ReportUpdateInputSchema } from '../inputTypeSchemas/ReportUpdateInputSchema'
import { ReportUncheckedUpdateInputSchema } from '../inputTypeSchemas/ReportUncheckedUpdateInputSchema'
import { ReportWhereUniqueInputSchema } from '../inputTypeSchemas/ReportWhereUniqueInputSchema'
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

export const ReportUpdateArgsSchema: z.ZodType<Prisma.ReportUpdateArgs> = z.object({
  select: ReportSelectSchema.optional(),
  include: z.lazy(() => ReportIncludeSchema).optional(),
  data: z.union([ ReportUpdateInputSchema, ReportUncheckedUpdateInputSchema ]),
  where: ReportWhereUniqueInputSchema, 
}).strict();

export default ReportUpdateArgsSchema;
