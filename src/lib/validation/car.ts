import { z } from 'zod';
export const carSchema=z.object({name:z.string().trim().min(1).max(120),year:z.coerce.number().int().min(1886).max(new Date().getFullYear()+2).nullable().optional(),description:z.string().trim().max(5000).nullable().optional(),slug:z.string().trim().min(1).max(150).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)});
export function slugify(value:string){return value.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,140);}
