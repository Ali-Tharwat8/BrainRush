import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyTypeSchema } from './PartyTypeSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { PartyStatusSchema } from './PartyStatusSchema';
import { NotificationUncheckedCreateNestedManyWithoutRelatedPartyInputSchema } from './NotificationUncheckedCreateNestedManyWithoutRelatedPartyInputSchema';

export const PartyUncheckedCreateWithoutParticipantsInputSchema: z.ZodType<Prisma.PartyUncheckedCreateWithoutParticipantsInput> = z.strictObject({
  roomCode: z.string().optional(),
  name: z.string(),
  type: z.lazy(() => PartyTypeSchema).optional(),
  creationDate: z.coerce.date().optional(),
  gameType: z.lazy(() => GameTypeSchema),
  status: z.lazy(() => PartyStatusSchema).optional(),
  quizPackId: z.string().optional().nullable(),
  creatorId: z.string(),
  notifications: z.lazy(() => NotificationUncheckedCreateNestedManyWithoutRelatedPartyInputSchema).optional(),
});

export default PartyUncheckedCreateWithoutParticipantsInputSchema;
