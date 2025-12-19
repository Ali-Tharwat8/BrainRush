import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const RefreshTokenCreateManyUserInputSchema: z.ZodType<Prisma.RefreshTokenCreateManyUserInput> = z.strictObject({
  id: z.string().optional(),
  token: z.string(),
  createdAt: z.coerce.date().optional(),
  expiresAt: z.coerce.date(),
});

export default RefreshTokenCreateManyUserInputSchema;
