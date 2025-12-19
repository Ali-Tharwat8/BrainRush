import { z } from 'zod';

export const GameTypeSchema = z.enum(['HungMan','Quiz']);

export type GameTypeType = `${z.infer<typeof GameTypeSchema>}`

export default GameTypeSchema;
