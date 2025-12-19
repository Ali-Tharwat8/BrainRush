import { z } from 'zod';
import { PartyTypeSchema } from '../inputTypeSchemas/PartyTypeSchema'
import { GameTypeSchema } from '../inputTypeSchemas/GameTypeSchema'
import { PartyStatusSchema } from '../inputTypeSchemas/PartyStatusSchema'

/////////////////////////////////////////
// PARTY SCHEMA
/////////////////////////////////////////

export const PartySchema = z.object({
  type: PartyTypeSchema,
  gameType: GameTypeSchema,
  status: PartyStatusSchema,
  roomCode: z.string(),
  name: z.string(),
  creationDate: z.coerce.date(),
  quizPackId: z.string().nullable(),
  creatorId: z.string(),
})

export type Party = z.infer<typeof PartySchema>

export default PartySchema;
