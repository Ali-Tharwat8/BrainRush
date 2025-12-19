import { z } from 'zod';

export const RequestScalarFieldEnumSchema = z.enum(['id','status','creationDate','quizPackId','senderId']);

export default RequestScalarFieldEnumSchema;
