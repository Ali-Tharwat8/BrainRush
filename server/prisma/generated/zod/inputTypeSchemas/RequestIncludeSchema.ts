import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizPackArgsSchema } from "../outputTypeSchemas/QuizPackArgsSchema"
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { NotificationFindManyArgsSchema } from "../outputTypeSchemas/NotificationFindManyArgsSchema"
import { RequestCountOutputTypeArgsSchema } from "../outputTypeSchemas/RequestCountOutputTypeArgsSchema"

export const RequestIncludeSchema: z.ZodType<Prisma.RequestInclude> = z.object({
  quizPack: z.union([z.boolean(),z.lazy(() => QuizPackArgsSchema)]).optional(),
  sender: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  notifications: z.union([z.boolean(),z.lazy(() => NotificationFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => RequestCountOutputTypeArgsSchema)]).optional(),
}).strict();

export default RequestIncludeSchema;
