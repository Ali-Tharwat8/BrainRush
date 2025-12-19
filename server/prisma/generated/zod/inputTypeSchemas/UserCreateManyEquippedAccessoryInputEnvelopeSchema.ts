import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateManyEquippedAccessoryInputSchema } from './UserCreateManyEquippedAccessoryInputSchema';

export const UserCreateManyEquippedAccessoryInputEnvelopeSchema: z.ZodType<Prisma.UserCreateManyEquippedAccessoryInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => UserCreateManyEquippedAccessoryInputSchema), z.lazy(() => UserCreateManyEquippedAccessoryInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default UserCreateManyEquippedAccessoryInputEnvelopeSchema;
