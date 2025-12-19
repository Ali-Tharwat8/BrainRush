import { z } from 'zod';
import { UserProfileStatusSchema } from '../inputTypeSchemas/UserProfileStatusSchema'

/////////////////////////////////////////
// USER PROFILE SCHEMA
/////////////////////////////////////////

export const UserProfileSchema = z.object({
  status: UserProfileStatusSchema,
  userId: z.string(),
  hungScore: z.number().int(),
  questionScore: z.number().int(),
  displayName: z.string(),
  avatarUrl: z.string(),
  bio: z.string().nullable(),
  lastSeenAt: z.coerce.date(),
  coins: z.number().int(),
})

export type UserProfile = z.infer<typeof UserProfileSchema>

export default UserProfileSchema;
