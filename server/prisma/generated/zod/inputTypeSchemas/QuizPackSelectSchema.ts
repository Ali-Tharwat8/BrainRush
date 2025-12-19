import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { QuizQuestionFindManyArgsSchema } from "../outputTypeSchemas/QuizQuestionFindManyArgsSchema"
import { PartyFindManyArgsSchema } from "../outputTypeSchemas/PartyFindManyArgsSchema"
import { RequestArgsSchema } from "../outputTypeSchemas/RequestArgsSchema"
import { UserArgsSchema } from "../outputTypeSchemas/UserArgsSchema"
import { QuizPackCountOutputTypeArgsSchema } from "../outputTypeSchemas/QuizPackCountOutputTypeArgsSchema"

export const QuizPackSelectSchema: z.ZodType<Prisma.QuizPackSelect> = z.object({
  id: z.boolean().optional(),
  title: z.boolean().optional(),
  coverUrl: z.boolean().optional(),
  description: z.boolean().optional(),
  publishStatus: z.boolean().optional(),
  creationDate: z.boolean().optional(),
  category: z.boolean().optional(),
  playCount: z.boolean().optional(),
  adderId: z.boolean().optional(),
  questions: z.union([z.boolean(),z.lazy(() => QuizQuestionFindManyArgsSchema)]).optional(),
  parties: z.union([z.boolean(),z.lazy(() => PartyFindManyArgsSchema)]).optional(),
  request: z.union([z.boolean(),z.lazy(() => RequestArgsSchema)]).optional(),
  adder: z.union([z.boolean(),z.lazy(() => UserArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => QuizPackCountOutputTypeArgsSchema)]).optional(),
}).strict()

export default QuizPackSelectSchema;
