import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PublishStatusSchema } from './PublishStatusSchema';
import { QuizCategorySchema } from './QuizCategorySchema';
import { QuizQuestionUncheckedCreateNestedManyWithoutPackInputSchema } from './QuizQuestionUncheckedCreateNestedManyWithoutPackInputSchema';
import { PartyUncheckedCreateNestedManyWithoutQuizPackInputSchema } from './PartyUncheckedCreateNestedManyWithoutQuizPackInputSchema';

export const QuizPackUncheckedCreateWithoutRequestInputSchema: z.ZodType<Prisma.QuizPackUncheckedCreateWithoutRequestInput> = z.strictObject({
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
});

export default QuizPackUncheckedCreateWithoutRequestInputSchema;
