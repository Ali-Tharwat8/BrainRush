import { z } from 'zod';
import { GameTypeSchema } from '../inputTypeSchemas/GameTypeSchema'

/////////////////////////////////////////
// ACHIEVEMENT SCHEMA
/////////////////////////////////////////

export const AchievementSchema = z.object({
  gameType: GameTypeSchema,
  id: z.string(),
  name: z.string(),
  description: z.string(),
  photoUrl: z.string(),
  score: z.number().int(),
  adderId: z.string().nullable(),
})

export type Achievement = z.infer<typeof AchievementSchema>

export default AchievementSchema;
