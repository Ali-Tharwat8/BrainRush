import { z } from 'zod';

export const PartyParticipantScalarFieldEnumSchema = z.enum(['userId','partyRoomCode','isHost','score','joinedAt']);

export default PartyParticipantScalarFieldEnumSchema;
