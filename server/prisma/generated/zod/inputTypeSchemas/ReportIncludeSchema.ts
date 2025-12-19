import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { NotificationFindManyArgsSchema } from "../outputTypeSchemas/NotificationFindManyArgsSchema"
import { ReportCountOutputTypeArgsSchema } from "../outputTypeSchemas/ReportCountOutputTypeArgsSchema"

export const ReportIncludeSchema: z.ZodType<Prisma.ReportInclude> = z.object({
  reported: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  reporter: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  notifications: z.union([z.boolean(),z.lazy(() => NotificationFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ReportCountOutputTypeArgsSchema)]).optional(),
}).strict();

export default ReportIncludeSchema;
