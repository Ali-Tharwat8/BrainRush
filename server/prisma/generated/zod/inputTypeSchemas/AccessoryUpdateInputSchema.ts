import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { IntFieldUpdateOperationsInputSchema } from './IntFieldUpdateOperationsInputSchema';
import { NullableStringFieldUpdateOperationsInputSchema } from './NullableStringFieldUpdateOperationsInputSchema';
import { UserUpdateOneWithoutAddedAccessoriesNestedInputSchema } from './UserUpdateOneWithoutAddedAccessoriesNestedInputSchema';
import { UserUpdateManyWithoutOwnedAccessoriesNestedInputSchema } from './UserUpdateManyWithoutOwnedAccessoriesNestedInputSchema';
import { UserUpdateManyWithoutEquippedAccessoryNestedInputSchema } from './UserUpdateManyWithoutEquippedAccessoryNestedInputSchema';

export const AccessoryUpdateInputSchema: z.ZodType<Prisma.AccessoryUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  price: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  framePhoto: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  backgroundPhoto: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  fontType: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  fontColor: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  adder: z.lazy(() => UserUpdateOneWithoutAddedAccessoriesNestedInputSchema).optional(),
  owners: z.lazy(() => UserUpdateManyWithoutOwnedAccessoriesNestedInputSchema).optional(),
  equippers: z.lazy(() => UserUpdateManyWithoutEquippedAccessoryNestedInputSchema).optional(),
});

export default AccessoryUpdateInputSchema;
