import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyTypeSchema } from './PartyTypeSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { PartyStatusSchema } from './PartyStatusSchema';
import { QuizPackCreateNestedOneWithoutPartiesInputSchema } from './QuizPackCreateNestedOneWithoutPartiesInputSchema';
import { UserCreateNestedOneWithoutCreatedPartiesInputSchema } from './UserCreateNestedOneWithoutCreatedPartiesInputSchema';
import { PartyParticipantCreateNestedManyWithoutPartyInputSchema } from './PartyParticipantCreateNestedManyWithoutPartyInputSchema';

export const PartyCreateWithoutNotificationsInputSchema: z.ZodType<Prisma.PartyCreateWithoutNotificationsInput> = z.strictObject({
  roomCode: z.string().optional(),
  name: z.string(),
  type: z.lazy(() => PartyTypeSchema).optional(),
  creationDate: z.coerce.date().optional(),
  gameType: z.lazy(() => GameTypeSchema),
  status: z.lazy(() => PartyStatusSchema).optional(),
  quizPack: z.lazy(() => QuizPackCreateNestedOneWithoutPartiesInputSchema).optional(),
  creator: z.lazy(() => UserCreateNestedOneWithoutCreatedPartiesInputSchema),
  participants: z.lazy(() => PartyParticipantCreateNestedManyWithoutPartyInputSchema).optional(),
});

export default PartyCreateWithoutNotificationsInputSchema;
