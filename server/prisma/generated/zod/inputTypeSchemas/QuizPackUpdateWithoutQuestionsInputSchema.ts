import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { PublishStatusSchema } from './PublishStatusSchema';
import { EnumPublishStatusFieldUpdateOperationsInputSchema } from './EnumPublishStatusFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { QuizCategorySchema } from './QuizCategorySchema';
import { EnumQuizCategoryFieldUpdateOperationsInputSchema } from './EnumQuizCategoryFieldUpdateOperationsInputSchema';
import { IntFieldUpdateOperationsInputSchema } from './IntFieldUpdateOperationsInputSchema';
import { PartyUpdateManyWithoutQuizPackNestedInputSchema } from './PartyUpdateManyWithoutQuizPackNestedInputSchema';
import { RequestUpdateOneWithoutQuizPackNestedInputSchema } from './RequestUpdateOneWithoutQuizPackNestedInputSchema';
import { UserUpdateOneWithoutAddedPacksNestedInputSchema } from './UserUpdateOneWithoutAddedPacksNestedInputSchema';

export const QuizPackUpdateWithoutQuestionsInputSchema: z.ZodType<Prisma.QuizPackUpdateWithoutQuestionsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  coverUrl: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  description: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  publishStatus: z.union([ z.lazy(() => PublishStatusSchema), z.lazy(() => EnumPublishStatusFieldUpdateOperationsInputSchema) ]).optional(),
  creationDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.lazy(() => QuizCategorySchema), z.lazy(() => EnumQuizCategoryFieldUpdateOperationsInputSchema) ]).optional(),
  playCount: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  parties: z.lazy(() => PartyUpdateManyWithoutQuizPackNestedInputSchema).optional(),
  request: z.lazy(() => RequestUpdateOneWithoutQuizPackNestedInputSchema).optional(),
  adder: z.lazy(() => UserUpdateOneWithoutAddedPacksNestedInputSchema).optional(),
});

export default QuizPackUpdateWithoutQuestionsInputSchema;
