import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { NotificationFindManyArgsSchema } from "../outputTypeSchemas/NotificationFindManyArgsSchema"
import { ReportCountOutputTypeArgsSchema } from "../outputTypeSchemas/ReportCountOutputTypeArgsSchema"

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

export default ReportSelectSchema;
