import { z } from 'zod';
import { UserStatusSchema } from '../inputTypeSchemas/UserStatusSchema'
import { RoleSchema } from '../inputTypeSchemas/RoleSchema'

/////////////////////////////////////////
// USER SCHEMA
/////////////////////////////////////////

export const UserSchema = z.object({
  status: UserStatusSchema,
  role: RoleSchema,
  id: z.string(),
  username: z.string(),
  email: z.string(),
  password: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  passwordResetToken: z.string().nullable(),
  passwordResetExpires: z.coerce.date().nullable(),
  equippedAccessoryId: z.string().nullable(),
})

export type User = z.infer<typeof UserSchema>

export default UserSchema;
