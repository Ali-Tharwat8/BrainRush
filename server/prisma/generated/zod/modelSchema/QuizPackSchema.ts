import { z } from 'zod';
import { PublishStatusSchema } from '../inputTypeSchemas/PublishStatusSchema'
import { QuizCategorySchema } from '../inputTypeSchemas/QuizCategorySchema'

/////////////////////////////////////////
// QUIZ PACK SCHEMA
/////////////////////////////////////////

export const QuizPackSchema = z.object({
  publishStatus: PublishStatusSchema,
  category: QuizCategorySchema,
  id: z.string(),
  title: z.string(),
  coverUrl: z.string(),
  description: z.string(),
  creationDate: z.coerce.date(),
  playCount: z.number().int(),
  adderId: z.string().nullable(),
})

export type QuizPack = z.infer<typeof QuizPackSchema>

export default QuizPackSchema;
