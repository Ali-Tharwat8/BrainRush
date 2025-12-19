import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PublishStatusSchema } from './PublishStatusSchema';
import { QuizCategorySchema } from './QuizCategorySchema';

export const QuizPackCreateManyAdderInputSchema: z.ZodType<Prisma.QuizPackCreateManyAdderInput> = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  coverUrl: z.string().optional(),
  description: z.string().optional(),
  publishStatus: z.lazy(() => PublishStatusSchema).optional(),
  creationDate: z.coerce.date().optional(),
  category: z.lazy(() => QuizCategorySchema).optional(),
  playCount: z.number().int().optional(),
});

export default QuizPackCreateManyAdderInputSchema;
