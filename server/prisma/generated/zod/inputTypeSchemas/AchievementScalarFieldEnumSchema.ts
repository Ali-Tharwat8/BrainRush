import { z } from 'zod';

export const AchievementScalarFieldEnumSchema = z.enum(['id','name','description','photoUrl','gameType','score','adderId']);

export default AchievementScalarFieldEnumSchema;
