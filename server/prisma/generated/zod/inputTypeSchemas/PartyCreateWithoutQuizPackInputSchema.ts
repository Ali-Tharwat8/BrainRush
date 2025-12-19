import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { PartyTypeSchema } from './PartyTypeSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { PartyStatusSchema } from './PartyStatusSchema';
import { UserCreateNestedOneWithoutCreatedPartiesInputSchema } from './UserCreateNestedOneWithoutCreatedPartiesInputSchema';
import { PartyParticipantCreateNestedManyWithoutPartyInputSchema } from './PartyParticipantCreateNestedManyWithoutPartyInputSchema';
import { NotificationCreateNestedManyWithoutRelatedPartyInputSchema } from './NotificationCreateNestedManyWithoutRelatedPartyInputSchema';

export const PartyCreateWithoutQuizPackInputSchema: z.ZodType<Prisma.PartyCreateWithoutQuizPackInput> = z.strictObject({
  roomCode: z.string().optional(),
  name: z.string(),
  type: z.lazy(() => PartyTypeSchema).optional(),
  creationDate: z.coerce.date().optional(),
  gameType: z.lazy(() => GameTypeSchema),
  status: z.lazy(() => PartyStatusSchema).optional(),
  creator: z.lazy(() => UserCreateNestedOneWithoutCreatedPartiesInputSchema),
  participants: z.lazy(() => PartyParticipantCreateNestedManyWithoutPartyInputSchema).optional(),
  notifications: z.lazy(() => NotificationCreateNestedManyWithoutRelatedPartyInputSchema).optional(),
});

export default PartyCreateWithoutQuizPackInputSchema;
