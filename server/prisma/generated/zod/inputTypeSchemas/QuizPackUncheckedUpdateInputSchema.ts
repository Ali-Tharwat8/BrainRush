import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { PublishStatusSchema } from './PublishStatusSchema';
import { EnumPublishStatusFieldUpdateOperationsInputSchema } from './EnumPublishStatusFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { QuizCategorySchema } from './QuizCategorySchema';
import { EnumQuizCategoryFieldUpdateOperationsInputSchema } from './EnumQuizCategoryFieldUpdateOperationsInputSchema';
import { IntFieldUpdateOperationsInputSchema } from './IntFieldUpdateOperationsInputSchema';
import { NullableStringFieldUpdateOperationsInputSchema } from './NullableStringFieldUpdateOperationsInputSchema';
import { QuizQuestionUncheckedUpdateManyWithoutPackNestedInputSchema } from './QuizQuestionUncheckedUpdateManyWithoutPackNestedInputSchema';
import { PartyUncheckedUpdateManyWithoutQuizPackNestedInputSchema } from './PartyUncheckedUpdateManyWithoutQuizPackNestedInputSchema';
import { RequestUncheckedUpdateOneWithoutQuizPackNestedInputSchema } from './RequestUncheckedUpdateOneWithoutQuizPackNestedInputSchema';

export const QuizPackUncheckedUpdateInputSchema: z.ZodType<Prisma.QuizPackUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  coverUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  publishStatus: z.union([ z.lazy(() => PublishStatusSchema), z.lazy(() => EnumPublishStatusFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.lazy(() => QuizCategorySchema), z.lazy(() => EnumQuizCategoryFieldUpdateOperationsInputSchema) ]).optional(),
  playCount: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  adderId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  questions: z.lazy(() => QuizQuestionUncheckedUpdateManyWithoutPackNestedInputSchema).optional(),
  parties: z.lazy(() => PartyUncheckedUpdateManyWithoutQuizPackNestedInputSchema).optional(),
  request: z.lazy(() => RequestUncheckedUpdateOneWithoutQuizPackNestedInputSchema).optional(),
});

export default QuizPackUncheckedUpdateInputSchema;
