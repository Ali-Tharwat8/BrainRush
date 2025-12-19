import { z } from 'zod';

/////////////////////////////////////////
// ACCESSORY SCHEMA
/////////////////////////////////////////

export const AccessorySchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().int(),
  framePhoto: z.string().nullable(),
  backgroundPhoto: z.string().nullable(),
  fontType: z.string().nullable(),
  fontColor: z.string().nullable(),
  adderId: z.string().nullable(),
})

export type Accessory = z.infer<typeof AccessorySchema>

export default AccessorySchema;
