import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateNestedOneWithoutAddedAccessoriesInputSchema } from './UserCreateNestedOneWithoutAddedAccessoriesInputSchema';
import { UserCreateNestedManyWithoutOwnedAccessoriesInputSchema } from './UserCreateNestedManyWithoutOwnedAccessoriesInputSchema';

export const AccessoryCreateWithoutEquippersInputSchema: z.ZodType<Prisma.AccessoryCreateWithoutEquippersInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  price: z.number().int(),
  framePhoto: z.string().optional().nullable(),
  backgroundPhoto: z.string().optional().nullable(),
  fontType: z.string().optional().nullable(),
  fontColor: z.string().optional().nullable(),
  adder: z.lazy(() => UserCreateNestedOneWithoutAddedAccessoriesInputSchema).optional(),
  owners: z.lazy(() => UserCreateNestedManyWithoutOwnedAccessoriesInputSchema).optional(),
});

export default AccessoryCreateWithoutEquippersInputSchema;
