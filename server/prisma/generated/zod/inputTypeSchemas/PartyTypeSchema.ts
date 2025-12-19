import { z } from 'zod';

export const PartyTypeSchema = z.enum(['private','public']);

export type PartyTypeType = `${z.infer<typeof PartyTypeSchema>}`

export default PartyTypeSchema;
