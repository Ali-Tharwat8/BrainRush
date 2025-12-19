import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PublishStatusSchema } from './PublishStatusSchema';
import { QuizCategorySchema } from './QuizCategorySchema';
import { QuizQuestionCreateNestedManyWithoutPackInputSchema } from './QuizQuestionCreateNestedManyWithoutPackInputSchema';
import { RequestCreateNestedOneWithoutQuizPackInputSchema } from './RequestCreateNestedOneWithoutQuizPackInputSchema';
import { UserCreateNestedOneWithoutAddedPacksInputSchema } from './UserCreateNestedOneWithoutAddedPacksInputSchema';

export const QuizPackCreateWithoutPartiesInputSchema: z.ZodType<Prisma.QuizPackCreateWithoutPartiesInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  coverUrl: z.string().optional(),
  description: z.string().optional(),
  publishStatus: z.lazy(() => PublishStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  category: z.lazy(() => QuizCategorySchema).optional(),
  playCount: z.number().int().optional(),
  questions: z.lazy(() => QuizQuestionCreateNestedManyWithoutPackInputSchema).optional(),
  request: z.lazy(() => RequestCreateNestedOneWithoutQuizPackInputSchema).optional(),
  adder: z.lazy(() => UserCreateNestedOneWithoutAddedPacksInputSchema).optional(),
});

export default QuizPackCreateWithoutPartiesInputSchema;
