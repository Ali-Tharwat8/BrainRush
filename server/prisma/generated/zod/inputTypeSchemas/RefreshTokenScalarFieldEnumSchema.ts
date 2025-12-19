import { z } from 'zod';

export const RefreshTokenScalarFieldEnumSchema = z.enum(['id','token','createdAt','expiresAt','userId']);

export default RefreshTokenScalarFieldEnumSchema;
