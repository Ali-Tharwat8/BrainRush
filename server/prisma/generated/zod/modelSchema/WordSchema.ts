import { z } from 'zod';

/////////////////////////////////////////
// WORD SCHEMA
/////////////////////////////////////////

export const WordSchema = z.object({
  id: z.string(),
  text: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  addedById: z.string().nullable(),
})

export type Word = z.infer<typeof WordSchema>

export default WordSchema;
