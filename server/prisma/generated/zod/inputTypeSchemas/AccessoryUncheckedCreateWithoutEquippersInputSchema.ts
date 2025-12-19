import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserUncheckedCreateNestedManyWithoutOwnedAccessoriesInputSchema } from './UserUncheckedCreateNestedManyWithoutOwnedAccessoriesInputSchema';

export const AccessoryUncheckedCreateWithoutEquippersInputSchema: z.ZodType<Prisma.AccessoryUncheckedCreateWithoutEquippersInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  price: z.number().int(),
  framePhoto: z.string().optional().nullable(),
  backgroundPhoto: z.string().optional().nullable(),
  fontType: z.string().optional().nullable(),
  fontColor: z.string().optional().nullable(),
  adderId: z.string().optional().nullable(),
  owners: z.lazy(() => UserUncheckedCreateNestedManyWithoutOwnedAccessoriesInputSchema).optional(),
});

export default AccessoryUncheckedCreateWithoutEquippersInputSchema;
