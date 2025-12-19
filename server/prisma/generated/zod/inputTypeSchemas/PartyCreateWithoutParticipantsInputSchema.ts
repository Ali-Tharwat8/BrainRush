import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyTypeSchema } from './PartyTypeSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { PartyStatusSchema } from './PartyStatusSchema';
import { QuizPackCreateNestedOneWithoutPartiesInputSchema } from './QuizPackCreateNestedOneWithoutPartiesInputSchema';
import { UserCreateNestedOneWithoutCreatedPartiesInputSchema } from './UserCreateNestedOneWithoutCreatedPartiesInputSchema';
import { NotificationCreateNestedManyWithoutRelatedPartyInputSchema } from './NotificationCreateNestedManyWithoutRelatedPartyInputSchema';

export const PartyCreateWithoutParticipantsInputSchema: z.ZodType<Prisma.PartyCreateWithoutParticipantsInput> = z.strictObject({
  roomCode: z.string().optional(),
  name: z.string(),
  type: z.lazy(() => PartyTypeSchema).optional(),
  creationDate: z.coerce.date().optional(),
  gameType: z.lazy(() => GameTypeSchema),
  status: z.lazy(() => PartyStatusSchema).optional(),
  quizPack: z.lazy(() => QuizPackCreateNestedOneWithoutPartiesInputSchema).optional(),
  creator: z.lazy(() => UserCreateNestedOneWithoutCreatedPartiesInputSchema),
  notifications: z.lazy(() => NotificationCreateNestedManyWithoutRelatedPartyInputSchema).optional(),
});

export default PartyCreateWithoutParticipantsInputSchema;
