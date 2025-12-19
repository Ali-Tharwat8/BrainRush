import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { RequestIncludeSchema } from '../inputTypeSchemas/RequestIncludeSchema'
import { RequestUpdateInputSchema } from '../inputTypeSchemas/RequestUpdateInputSchema'
import { RequestUncheckedUpdateInputSchema } from '../inputTypeSchemas/RequestUncheckedUpdateInputSchema'
import { RequestWhereUniqueInputSchema } from '../inputTypeSchemas/RequestWhereUniqueInputSchema'
import { QuizPackArgsSchema } from "../outputTypeSchemas/QuizPackArgsSchema"
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { NotificationFindManyArgsSchema } from "../outputTypeSchemas/NotificationFindManyArgsSchema"
import { RequestCountOutputTypeArgsSchema } from "../outputTypeSchemas/RequestCountOutputTypeArgsSchema"
// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const RequestSelectSchema: z.ZodType<Prisma.RequestSelect> = z.object({
  id: z.boolean().optional(),
  status: z.boolean().optional(),
  creationDate: z.boolean().optional(),
  quizPackId: z.boolean().optional(),
  senderId: z.boolean().optional(),
  quizPack: z.union([z.boolean(),z.lazy(() => QuizPackArgsSchema)]).optional(),
  sender: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  notifications: z.union([z.boolean(),z.lazy(() => NotificationFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => RequestCountOutputTypeArgsSchema)]).optional(),
}).strict()

export const RequestUpdateArgsSchema: z.ZodType<Prisma.RequestUpdateArgs> = z.object({
  select: RequestSelectSchema.optional(),
  include: z.lazy(() => RequestIncludeSchema).optional(),
  data: z.union([ RequestUpdateInputSchema, RequestUncheckedUpdateInputSchema ]),
  where: RequestWhereUniqueInputSchema, 
}).strict();

export default RequestUpdateArgsSchema;
