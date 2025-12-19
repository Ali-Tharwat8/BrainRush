import { z } from 'zod';

export const UserProfileScalarFieldEnumSchema = z.enum(['userId','hungScore','questionScore','displayName','avatarUrl','bio','status','lastSeenAt','coins']);

export default UserProfileScalarFieldEnumSchema;
