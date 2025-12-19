import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { EnumPartyTypeFilterSchema } from './EnumPartyTypeFilterSchema';
import { PartyTypeSchema } from './PartyTypeSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { EnumGameTypeFilterSchema } from './EnumGameTypeFilterSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { EnumPartyStatusFilterSchema } from './EnumPartyStatusFilterSchema';
import { PartyStatusSchema } from './PartyStatusSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';

export const PartyScalarWhereInputSchema: z.ZodType<Prisma.PartyScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => PartyScalarWhereInputSchema), z.lazy(() => PartyScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => PartyScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => PartyScalarWhereInputSchema), z.lazy(() => PartyScalarWhereInputSchema).array() ]).optional(),
  roomCode: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => EnumPartyTypeFilterSchema), z.lazy(() => PartyTypeSchema) ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  gameType: z.union([ z.lazy(() => EnumGameTypeFilterSchema), z.lazy(() => GameTypeSchema) ]).optional(),
  status: z.union([ z.lazy(() => EnumPartyStatusFilterSchema), z.lazy(() => PartyStatusSchema) ]).optional(),
  quizPackId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  creatorId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
});

export default PartyScalarWhereInputSchema;
