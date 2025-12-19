import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { UserCreateNestedManyWithoutOwnedAccessoriesInputSchema } from './UserCreateNestedManyWithoutOwnedAccessoriesInputSchema';
import { UserCreateNestedManyWithoutEquippedAccessoryInputSchema } from './UserCreateNestedManyWithoutEquippedAccessoryInputSchema';

export const AccessoryCreateWithoutAdderInputSchema: z.ZodType<Prisma.AccessoryCreateWithoutAdderInput> = z.strictObject({
  id: z.string().optional(),
  name: z.string(),
  price: z.number().int(),
  framePhoto: z.string().optional().nullable(),
  backgroundPhoto: z.string().optional().nullable(),
  fontType: z.string().optional().nullable(),
  fontColor: z.string().optional().nullable(),
  owners: z.lazy(() => UserCreateNestedManyWithoutOwnedAccessoriesInputSchema).optional(),
  equippers: z.lazy(() => UserCreateNestedManyWithoutEquippedAccessoryInputSchema).optional(),
});

export default AccessoryCreateWithoutAdderInputSchema;
