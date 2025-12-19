import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { EnumPublishStatusFilterSchema } from './EnumPublishStatusFilterSchema';
import { PublishStatusSchema } from './PublishStatusSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { EnumQuizCategoryFilterSchema } from './EnumQuizCategoryFilterSchema';
import { QuizCategorySchema } from './QuizCategorySchema';
import { IntFilterSchema } from './IntFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';

export const QuizPackScalarWhereInputSchema: z.ZodType<Prisma.QuizPackScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => QuizPackScalarWhereInputSchema), z.lazy(() => QuizPackScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => QuizPackScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => QuizPackScalarWhereInputSchema), z.lazy(() => QuizPackScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  coverUrl: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  publishStatus: z.union([ z.lazy(() => EnumPublishStatusFilterSchema), z.lazy(() => PublishStatusSchema) ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  category: z.union([ z.lazy(() => EnumQuizCategoryFilterSchema), z.lazy(() => QuizCategorySchema) ]).optional(),
  playCount: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  adderId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
});

export default QuizPackScalarWhereInputSchema;
