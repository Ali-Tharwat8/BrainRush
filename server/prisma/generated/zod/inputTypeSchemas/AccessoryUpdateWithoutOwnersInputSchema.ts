import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { IntFieldUpdateOperationsInputSchema } from './IntFieldUpdateOperationsInputSchema';
import { NullableStringFieldUpdateOperationsInputSchema } from './NullableStringFieldUpdateOperationsInputSchema';
import { UserUpdateOneWithoutAddedAccessoriesNestedInputSchema } from './UserUpdateOneWithoutAddedAccessoriesNestedInputSchema';
import { UserUpdateManyWithoutEquippedAccessoryNestedInputSchema } from './UserUpdateManyWithoutEquippedAccessoryNestedInputSchema';

export const AccessoryUpdateWithoutOwnersInputSchema: z.ZodType<Prisma.AccessoryUpdateWithoutOwnersInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  price: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  framePhoto: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  backgroundPhoto: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  fontType: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  fontColor: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  adder: z.lazy(() => UserUpdateOneWithoutAddedAccessoriesNestedInputSchema).optional(),
  equippers: z.lazy(() => UserUpdateManyWithoutEquippedAccessoryNestedInputSchema).optional(),
});

export default AccessoryUpdateWithoutOwnersInputSchema;
