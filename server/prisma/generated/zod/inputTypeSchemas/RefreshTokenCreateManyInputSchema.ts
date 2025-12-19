import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const RefreshTokenCreateManyInputSchema: z.ZodType<Prisma.RefreshTokenCreateManyInput> = z.strictObject({
  id: z.string().optional(),
  token: z.string(),
  createdAt: z.coerce.date().optional(),
  expiresAt: z.coerce.date(),
  userId: z.string(),
});

export default RefreshTokenCreateManyInputSchema;
