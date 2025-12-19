import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateNestedOneWithoutAddedAccessoriesInputSchema } from './UserCreateNestedOneWithoutAddedAccessoriesInputSchema';
import { UserCreateNestedManyWithoutEquippedAccessoryInputSchema } from './UserCreateNestedManyWithoutEquippedAccessoryInputSchema';

export const AccessoryCreateWithoutOwnersInputSchema: z.ZodType<Prisma.AccessoryCreateWithoutOwnersInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  price: z.number().int(),
  framePhoto: z.string().optional().nullable(),
  backgroundPhoto: z.string().optional().nullable(),
  fontType: z.string().optional().nullable(),
  fontColor: z.string().optional().nullable(),
  adder: z.lazy(() => UserCreateNestedOneWithoutAddedAccessoriesInputSchema).optional(),
  equippers: z.lazy(() => UserCreateNestedManyWithoutEquippedAccessoryInputSchema).optional(),
});

export default AccessoryCreateWithoutOwnersInputSchema;
