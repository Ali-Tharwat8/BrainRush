import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUncheckedCreateNestedManyWithoutEquippedAccessoryInputSchema } from './UserUncheckedCreateNestedManyWithoutEquippedAccessoryInputSchema';

export const AccessoryUncheckedCreateWithoutOwnersInputSchema: z.ZodType<Prisma.AccessoryUncheckedCreateWithoutOwnersInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  price: z.number().int(),
  framePhoto: z.string().optional().nullable(),
  backgroundPhoto: z.string().optional().nullable(),
  fontType: z.string().optional().nullable(),
  fontColor: z.string().optional().nullable(),
  adderId: z.string().optional().nullable(),
  equippers: z.lazy(() => UserUncheckedCreateNestedManyWithoutEquippedAccessoryInputSchema).optional(),
});

export default AccessoryUncheckedCreateWithoutOwnersInputSchema;
