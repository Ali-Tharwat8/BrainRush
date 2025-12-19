import type { Prisma } from '@prisma/client';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { IntFieldUpdateOperationsInputSchema } from './IntFieldUpdateOperationsInputSchema';
import { NullableStringFieldUpdateOperationsInputSchema } from './NullableStringFieldUpdateOperationsInputSchema';
import { UserUncheckedUpdateManyWithoutOwnedAccessoriesNestedInputSchema } from './UserUncheckedUpdateManyWithoutOwnedAccessoriesNestedInputSchema';
import { UserUncheckedUpdateManyWithoutEquippedAccessoryNestedInputSchema } from './UserUncheckedUpdateManyWithoutEquippedAccessoryNestedInputSchema';

export const AccessoryUncheckedUpdateInputSchema: z.ZodType<Prisma.AccessoryUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  name: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  price: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  framePhoto: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  backgroundPhoto: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  fontType: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  fontColor: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  adderId: z.union([ z.string(),z.lazy(() => NullableStringFieldUpdateOperationsInputSchema) ]).optional().nullable(),
  owners: z.lazy(() => UserUncheckedUpdateManyWithoutOwnedAccessoriesNestedInputSchema).optional(),
  equippers: z.lazy(() => UserUncheckedUpdateManyWithoutEquippedAccessoryNestedInputSchema).optional(),
});

export default AccessoryUncheckedUpdateInputSchema;
