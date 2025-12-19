import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyTypeSchema } from './PartyTypeSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { PartyStatusSchema } from './PartyStatusSchema';
import { PartyParticipantUncheckedCreateNestedManyWithoutPartyInputSchema } from './PartyParticipantUncheckedCreateNestedManyWithoutPartyInputSchema';
import { NotificationUncheckedCreateNestedManyWithoutRelatedPartyInputSchema } from './NotificationUncheckedCreateNestedManyWithoutRelatedPartyInputSchema';

export const PartyUncheckedCreateWithoutCreatorInputSchema: z.ZodType<Prisma.PartyUncheckedCreateWithoutCreatorInput> = z.strictObject({
  roomCode: z.string().optional(),
  name: z.string(),
  type: z.lazy(() => PartyTypeSchema).optional(),
  creationDate: z.coerce.date().optional(),
  gameType: z.lazy(() => GameTypeSchema),
  status: z.lazy(() => PartyStatusSchema).optional(),
  quizPackId: z.string().optional().nullable(),
  participants: z.lazy(() => PartyParticipantUncheckedCreateNestedManyWithoutPartyInputSchema).optional(),
  notifications: z.lazy(() => NotificationUncheckedCreateNestedManyWithoutRelatedPartyInputSchema).optional(),
});

export default PartyUncheckedCreateWithoutCreatorInputSchema;
