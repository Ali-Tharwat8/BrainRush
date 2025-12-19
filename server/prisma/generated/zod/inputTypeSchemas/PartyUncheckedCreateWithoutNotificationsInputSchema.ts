import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyTypeSchema } from './PartyTypeSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { PartyStatusSchema } from './PartyStatusSchema';
import { PartyParticipantUncheckedCreateNestedManyWithoutPartyInputSchema } from './PartyParticipantUncheckedCreateNestedManyWithoutPartyInputSchema';

export const PartyUncheckedCreateWithoutNotificationsInputSchema: z.ZodType<Prisma.PartyUncheckedCreateWithoutNotificationsInput> = z.strictObject({
  roomCode: z.string().optional(),
  name: z.string(),
  type: z.lazy(() => PartyTypeSchema).optional(),
  creationDate: z.coerce.date().optional(),
  gameType: z.lazy(() => GameTypeSchema),
  status: z.lazy(() => PartyStatusSchema).optional(),
  quizPackId: z.string().optional().nullable(),
  creatorId: z.string(),
  participants: z.lazy(() => PartyParticipantUncheckedCreateNestedManyWithoutPartyInputSchema).optional(),
});

export default PartyUncheckedCreateWithoutNotificationsInputSchema;
