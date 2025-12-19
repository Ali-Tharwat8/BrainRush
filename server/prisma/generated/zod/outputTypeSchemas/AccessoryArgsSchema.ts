import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { AccessorySelectSchema } from '../inputTypeSchemas/AccessorySelectSchema';
import { AccessoryIncludeSchema } from '../inputTypeSchemas/AccessoryIncludeSchema';

export const AccessoryArgsSchema: z.ZodType<Prisma.AccessoryDefaultArgs> = z.object({
  select: z.lazy(() => AccessorySelectSchema).optional(),
  include: z.lazy(() => AccessoryIncludeSchema).optional(),
}).strict();

export default AccessoryArgsSchema;
