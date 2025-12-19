import { z } from 'zod';

export const UserScalarFieldEnumSchema = z.enum(['id','username','email','password','status','role','createdAt','updatedAt','passwordResetToken','passwordResetExpires','equippedAccessoryId']);

export default UserScalarFieldEnumSchema;
