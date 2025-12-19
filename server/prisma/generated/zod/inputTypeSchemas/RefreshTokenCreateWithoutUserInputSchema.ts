import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const RefreshTokenCreateWithoutUserInputSchema: z.ZodType<Prisma.RefreshTokenCreateWithoutUserInput> = z.strictObject({
  id: z.string().optional(),
  token: z.string(),
  createdAt: z.coerce.date().optional(),
  expiresAt: z.coerce.date(),
});

export default RefreshTokenCreateWithoutUserInputSchema;
