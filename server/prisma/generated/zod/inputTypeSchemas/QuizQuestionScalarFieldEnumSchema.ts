import { z } from 'zod';

export const QuizQuestionScalarFieldEnumSchema = z.enum(['id','text','answer','createdAt','packId']);

export default QuizQuestionScalarFieldEnumSchema;
