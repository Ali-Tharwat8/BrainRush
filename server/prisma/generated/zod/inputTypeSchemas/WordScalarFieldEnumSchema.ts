import { z } from 'zod';

export const WordScalarFieldEnumSchema = z.enum(['id','text','createdAt','updatedAt','addedById']);

export default WordScalarFieldEnumSchema;
