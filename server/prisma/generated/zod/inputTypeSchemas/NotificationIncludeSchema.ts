import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { PartyArgsSchema } from "../outputTypeSchemas/PartyArgsSchema"
import { ReportArgsSchema } from "../outputTypeSchemas/ReportArgsSchema"
import { RequestArgsSchema } from "../outputTypeSchemas/RequestArgsSchema"

export const NotificationIncludeSchema: z.ZodType<Prisma.NotificationInclude> = z.object({
  targetUser: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  causerUser: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  relatedParty: z.union([z.boolean(),z.lazy(() => PartyArgsSchema)]).optional(),
  relatedReport: z.union([z.boolean(),z.lazy(() => ReportArgsSchema)]).optional(),
  relatedRequest: z.union([z.boolean(),z.lazy(() => RequestArgsSchema)]).optional(),
}).strict();

export default NotificationIncludeSchema;
