import { z } from 'zod';

export const PartyScalarFieldEnumSchema = z.enum(['roomCode','name','type','creationDate','gameType','status','quizPackId','creatorId']);

export default PartyScalarFieldEnumSchema;
