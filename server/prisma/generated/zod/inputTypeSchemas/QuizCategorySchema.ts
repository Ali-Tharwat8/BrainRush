import { z } from 'zod';

export const QuizCategorySchema = z.enum(['General','Technology','Science','History','Geography','Sports','Movies','Music','Gaming']);

export type QuizCategoryType = `${z.infer<typeof QuizCategorySchema>}`

export default QuizCategorySchema;
