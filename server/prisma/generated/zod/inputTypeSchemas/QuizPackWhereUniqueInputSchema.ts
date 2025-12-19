import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { EnumPublishStatusFilterSchema } from './EnumPublishStatusFilterSchema';
import { PublishStatusSchema } from './PublishStatusSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { EnumQuizCategoryFilterSchema } from './EnumQuizCategoryFilterSchema';
import { QuizCategorySchema } from './QuizCategorySchema';
import { IntFilterSchema } from './IntFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { QuizQuestionListRelationFilterSchema } from './QuizQuestionListRelationFilterSchema';
import { PartyListRelationFilterSchema } from './PartyListRelationFilterSchema';
import { RequestNullableRelationFilterSchema } from './RequestNullableRelationFilterSchema';
import { RequestWhereInputSchema } from './RequestWhereInputSchema';
import { UserNullableRelationFilterSchema } from './UserNullableRelationFilterSchema';
import { UserWhereInputSchema } from './UserWhereInputSchema';

export const QuizPackWhereUniqueInputSchema: z.ZodType<Prisma.QuizPackWhereUniqueInput> = z.object({
  id: z.string(),
})
.and(z.strictObject({
  id: z.string().optional(),
  AND: z.union([ z.lazy(() => QuizPackWhereInputSchema), z.lazy(() => QuizPackWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => QuizPackWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => QuizPackWhereInputSchema), z.lazy(() => QuizPackWhereInputSchema).array() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  coverUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  publishStatus: z.union([ z.lazy(() => EnumPublishStatusFilterSchema), z.lazy(() => PublishStatusSchema) ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  category: z.union([ z.lazy(() => EnumQuizCategoryFilterSchema), z.lazy(() => QuizCategorySchema) ]).optional(),
  playCount: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  adderId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  questions: z.lazy(() => QuizQuestionListRelationFilterSchema).optional(),
  parties: z.lazy(() => PartyListRelationFilterSchema).optional(),
  request: z.union([ z.lazy(() => RequestNullableRelationFilterSchema), z.lazy(() => RequestWhereInputSchema) ]).optional().nullable(),
  adder: z.union([ z.lazy(() => UserNullableRelationFilterSchema), z.lazy(() => UserWhereInputSchema) ]).optional().nullable(),
}));

export default QuizPackWhereUniqueInputSchema;
