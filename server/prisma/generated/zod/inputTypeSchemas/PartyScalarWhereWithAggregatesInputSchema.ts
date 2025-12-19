import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringWithAggregatesFilterSchema } from './StringWithAggregatesFilterSchema';
import { EnumPartyTypeWithAggregatesFilterSchema } from './EnumPartyTypeWithAggregatesFilterSchema';
import { PartyTypeSchema } from './PartyTypeSchema';
import { DateTimeWithAggregatesFilterSchema } from './DateTimeWithAggregatesFilterSchema';
import { EnumGameTypeWithAggregatesFilterSchema } from './EnumGameTypeWithAggregatesFilterSchema';
import { GameTypeSchema } from './GameTypeSchema';
import { EnumPartyStatusWithAggregatesFilterSchema } from './EnumPartyStatusWithAggregatesFilterSchema';
import { PartyStatusSchema } from './PartyStatusSchema';
import { StringNullableWithAggregatesFilterSchema } from './StringNullableWithAggregatesFilterSchema';

export const PartyScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.PartyScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => PartyScalarWhereWithAggregatesInputSchema), z.lazy(() => PartyScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => PartyScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => PartyScalarWhereWithAggregatesInputSchema), z.lazy(() => PartyScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  roomCode: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  type: z.union([ z.lazy(() => EnumPartyTypeWithAggregatesFilterSchema), z.lazy(() => PartyTypeSchema) ]).optional(),
  creationDate: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
  gameType: z.union([ z.lazy(() => EnumGameTypeWithAggregatesFilterSchema), z.lazy(() => GameTypeSchema) ]).optional(),
  status: z.union([ z.lazy(() => EnumPartyStatusWithAggregatesFilterSchema), z.lazy(() => PartyStatusSchema) ]).optional(),
  quizPackId: z.union([ z.lazy(() => StringNullableWithAggregatesFilterSchema), z.string() ]).optional().nullable(),
  creatorId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
});

export default PartyScalarWhereWithAggregatesInputSchema;
