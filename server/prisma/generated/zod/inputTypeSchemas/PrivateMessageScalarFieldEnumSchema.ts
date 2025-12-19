import { z } from 'zod';

export const PrivateMessageScalarFieldEnumSchema = z.enum(['id','content','creationDate','senderId','receiverId']);

export default PrivateMessageScalarFieldEnumSchema;
