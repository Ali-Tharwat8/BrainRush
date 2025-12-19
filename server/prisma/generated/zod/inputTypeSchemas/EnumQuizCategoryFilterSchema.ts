import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizCategorySchema } from './QuizCategorySchema';
import { NestedEnumQuizCategoryFilterSchema } from './NestedEnumQuizCategoryFilterSchema';

export const EnumQuizCategoryFilterSchema: z.ZodType<Prisma.EnumQuizCategoryFilter> = z.strictObject({
  equals: z.lazy(() => QuizCategorySchema).optional(),
  in: z.lazy(() => QuizCategorySchema).array().optional(),
  notIn: z.lazy(() => QuizCategorySchema).array().optional(),
  not: z.union([ z.lazy(() => QuizCategorySchema), z.lazy(() => NestedEnumQuizCategoryFilterSchema) ]).optional(),
});

export default EnumQuizCategoryFilterSchema;
