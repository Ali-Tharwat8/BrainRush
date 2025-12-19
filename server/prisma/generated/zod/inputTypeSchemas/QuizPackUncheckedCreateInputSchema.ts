import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PublishStatusSchema } from './PublishStatusSchema';
import { QuizCategorySchema } from './QuizCategorySchema';
import { QuizQuestionUncheckedCreateNestedManyWithoutPackInputSchema } from './QuizQuestionUncheckedCreateNestedManyWithoutPackInputSchema';
import { PartyUncheckedCreateNestedManyWithoutQuizPackInputSchema } from './PartyUncheckedCreateNestedManyWithoutQuizPackInputSchema';
import { RequestUncheckedCreateNestedOneWithoutQuizPackInputSchema } from './RequestUncheckedCreateNestedOneWithoutQuizPackInputSchema';

export const QuizPackUncheckedCreateInputSchema: z.ZodType<Prisma.QuizPackUncheckedCreateInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  coverUrl: z.string().optional(),
  description: z.string().optional(),
  publishStatus: z.lazy(() => PublishStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  category: z.lazy(() => QuizCategorySchema).optional(),
  playCount: z.number().int().optional(),
  adderId: z.string().optional().nullable(),
  questions: z.lazy(() => QuizQuestionUncheckedCreateNestedManyWithoutPackInputSchema).optional(),
  parties: z.lazy(() => PartyUncheckedCreateNestedManyWithoutQuizPackInputSchema).optional(),
  request: z.lazy(() => RequestUncheckedCreateNestedOneWithoutQuizPackInputSchema).optional(),
});

export default QuizPackUncheckedCreateInputSchema;
