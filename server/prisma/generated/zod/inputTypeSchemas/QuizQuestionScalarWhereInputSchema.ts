import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';

export const QuizQuestionScalarWhereInputSchema: z.ZodType<Prisma.QuizQuestionScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => QuizQuestionScalarWhereInputSchema), z.lazy(() => QuizQuestionScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => QuizQuestionScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => QuizQuestionScalarWhereInputSchema), z.lazy(() => QuizQuestionScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  answer: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  packId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
});

export default QuizQuestionScalarWhereInputSchema;
