import { z } from 'zod';

/////////////////////////////////////////
// PARTY PARTICIPANT SCHEMA
/////////////////////////////////////////

export const PartyParticipantSchema = z.object({
  userId: z.string(),
  partyRoomCode: z.string(),
  isHost: z.boolean(),
  score: z.number().int(),
  joinedAt: z.coerce.date(),
})

export type PartyParticipant = z.infer<typeof PartyParticipantSchema>

export default PartyParticipantSchema;
