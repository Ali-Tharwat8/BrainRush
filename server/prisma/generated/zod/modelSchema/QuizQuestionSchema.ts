import { z } from 'zod';

/////////////////////////////////////////
// QUIZ QUESTION SCHEMA
/////////////////////////////////////////

export const QuizQuestionSchema = z.object({
  id: z.string(),
  text: z.string().nullable(),
  answer: z.string(),
  createdAt: z.coerce.date(),
  packId: z.string(),
})

export type QuizQuestion = z.infer<typeof QuizQuestionSchema>

export default QuizQuestionSchema;
