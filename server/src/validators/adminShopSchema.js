import { z } from 'zod';



export const createAccessorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.number().int().min(0, "Price must be a positive number"),
  
  // These are optional because an item might not have all of them
  framePhoto: z.string().url("Must be a valid URL").url(),
  backgroundPhoto: z.string().url("Must be a valid URL").url(),
  fontType: z.string(),
  fontColor: z.string().regex(/^#([0-9A-F]{3}){1,2}$/i, "Must be a valid Hex Color"),
}).strict();


// --- 2. UPDATE SCHEMA ---
// Everything is optional here because we might only want to change the price.
export const updateAccessorySchema = z.object({
  name: z.string().min(1, "Name cannot be empty").optional(),
  price: z.number().int().min(0).optional(),
  
  framePhoto: z.string().url("Must be a valid URL").optional(),
  backgroundPhoto: z.string().url("Must be a valid URL").optional(),
  fontType: z.string().optional(),
  fontColor: z.string().regex(/^#([0-9A-F]{3}){1,2}$/i, "Must be a valid Hex Color").optional(),
}).strict();

