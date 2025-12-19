import { z } from 'zod';

export const QuizPackScalarFieldEnumSchema = z.enum(['id','title','coverUrl','description','publishStatus','creationDate','category','playCount','adderId']);

export default QuizPackScalarFieldEnumSchema;
