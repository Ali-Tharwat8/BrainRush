import type { Prisma } from '@prisma/client';

import { z } from 'zod';

export const AccessoryCreateManyAdderInputSchema: z.ZodType<Prisma.AccessoryCreateManyAdderInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  price: z.number().int(),
  framePhoto: z.string().optional().nullable(),
  backgroundPhoto: z.string().optional().nullable(),
  fontType: z.string().optional().nullable(),
  fontColor: z.string().optional().nullable(),
});

export default AccessoryCreateManyAdderInputSchema;
