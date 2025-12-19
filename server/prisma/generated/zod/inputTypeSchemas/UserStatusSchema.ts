import { z } from 'zod';

export const UserStatusSchema = z.enum(['active','banned']);

export type UserStatusType = `${z.infer<typeof UserStatusSchema>}`

export default UserStatusSchema;
