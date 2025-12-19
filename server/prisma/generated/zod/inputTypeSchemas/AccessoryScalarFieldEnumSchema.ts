import { z } from 'zod';

export const AccessoryScalarFieldEnumSchema = z.enum(['id','name','price','framePhoto','backgroundPhoto','fontType','fontColor','adderId']);

export default AccessoryScalarFieldEnumSchema;
