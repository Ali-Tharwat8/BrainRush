import { z } from 'zod';

export const UserProfileStatusSchema = z.enum(['online','offline','inParty','inGame']);

export type UserProfileStatusType = `${z.infer<typeof UserProfileStatusSchema>}`

export default UserProfileStatusSchema;
