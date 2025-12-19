import { z } from 'zod';

export const PartyStatusSchema = z.enum(['finished','waiting','inGame']);

export type PartyStatusType = `${z.infer<typeof PartyStatusSchema>}`

export default PartyStatusSchema;
