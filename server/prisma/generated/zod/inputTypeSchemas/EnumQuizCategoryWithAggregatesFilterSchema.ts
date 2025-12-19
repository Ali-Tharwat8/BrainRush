import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizCategorySchema } from './QuizCategorySchema';
import { NestedEnumQuizCategoryWithAggregatesFilterSchema } from './NestedEnumQuizCategoryWithAggregatesFilterSchema';
import { NestedIntFilterSchema } from './NestedIntFilterSchema';
import { NestedEnumQuizCategoryFilterSchema } from './NestedEnumQuizCategoryFilterSchema';

export const EnumQuizCategoryWithAggregatesFilterSchema: z.ZodType<Prisma.EnumQuizCategoryWithAggregatesFilter> = z.strictObject({
  equals: z.lazy(() => QuizCategorySchema).optional(),
  in: z.lazy(() => QuizCategorySchema).array().optional(),
  notIn: z.lazy(() => QuizCategorySchema).array().optional(),
  not: z.union([ z.lazy(() => QuizCategorySchema), z.lazy(() => NestedEnumQuizCategoryWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedEnumQuizCategoryFilterSchema).optional(),
  _max: z.lazy(() => NestedEnumQuizCategoryFilterSchema).optional(),
});

export default EnumQuizCategoryWithAggregatesFilterSchema;
