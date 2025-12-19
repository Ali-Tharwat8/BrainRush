import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringWithAggregatesFilterSchema } from './StringWithAggregatesFilterSchema';
import { EnumPublishStatusWithAggregatesFilterSchema } from './EnumPublishStatusWithAggregatesFilterSchema';
import { PublishStatusSchema } from './PublishStatusSchema';
import { DateTimeWithAggregatesFilterSchema } from './DateTimeWithAggregatesFilterSchema';
import { EnumQuizCategoryWithAggregatesFilterSchema } from './EnumQuizCategoryWithAggregatesFilterSchema';
import { QuizCategorySchema } from './QuizCategorySchema';
import { IntWithAggregatesFilterSchema } from './IntWithAggregatesFilterSchema';
import { StringNullableWithAggregatesFilterSchema } from './StringNullableWithAggregatesFilterSchema';

export const QuizPackScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.QuizPackScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => QuizPackScalarWhereWithAggregatesInputSchema), z.lazy(() => QuizPackScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => QuizPackScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => QuizPackScalarWhereWithAggregatesInputSchema), z.lazy(() => QuizPackScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  coverUrl: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  publishStatus: z.union([ z.lazy(() => EnumPublishStatusWithAggregatesFilterSchema), z.lazy(() => PublishStatusSchema) ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  category: z.union([ z.lazy(() => EnumQuizCategoryWithAggregatesFilterSchema), z.lazy(() => QuizCategorySchema) ]).optional(),
  playCount: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  adderId: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
});

export default QuizPackScalarWhereWithAggregatesInputSchema;
