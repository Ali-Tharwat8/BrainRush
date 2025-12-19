import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const PartyParticipantUserIdPartyRoomCodeCompoundUniqueInputSchema: z.ZodType<Prisma.PartyParticipantUserIdPartyRoomCodeCompoundUniqueInput> = z.strictObject({
  userId: z.string(),
  partyRoomCode: z.string(),
});

export default PartyParticipantUserIdPartyRoomCodeCompoundUniqueInputSchema;
