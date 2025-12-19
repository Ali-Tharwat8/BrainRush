import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { QuizPackRelationFilterSchema } from './QuizPackRelationFilterSchema';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';

export const QuizQuestionWhereInputSchema: z.ZodType<Prisma.QuizQuestionWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => QuizQuestionWhereInputSchema), z.lazy(() => QuizQuestionWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => QuizQuestionWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => QuizQuestionWhereInputSchema), z.lazy(() => QuizQuestionWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  text: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  answer: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  packId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  pack: z.union([ z.lazy(() => QuizPackRelationFilterSchema), z.lazy(() => QuizPackWhereInputSchema) ]).optional(),
});

export default QuizQuestionWhereInputSchema;
