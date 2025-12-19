import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { QuizQuestionWhereInputSchema } from './QuizQuestionWhereInputSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { QuizPackRelationFilterSchema } from './QuizPackRelationFilterSchema';
import { QuizPackWhereInputSchema } from './QuizPackWhereInputSchema';

export const QuizQuestionWhereUniqueInputSchema: z.ZodType<Prisma.QuizQuestionWhereUniqueInput> = z.object({
  id: z.string(),
})
.and(z.strictObject({
  id: z.string().optional(),
  AND: z.union([ z.lazy(() => QuizQuestionWhereInputSchema), z.lazy(() => QuizQuestionWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => QuizQuestionWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => QuizQuestionWhereInputSchema), z.lazy(() => QuizQuestionWhereInputSchema).array() ]).optional(),
  text: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  answer: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  packId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  pack: z.union([ z.lazy(() => QuizPackRelationFilterSchema), z.lazy(() => QuizPackWhereInputSchema) ]).optional(),
}));

export default QuizQuestionWhereUniqueInputSchema;
