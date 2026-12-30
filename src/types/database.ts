export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];
export type Car={id:string;name:string;slug:string;year:number|null;description:string|null;cover_image_url:string|null;created_at:string;updated_at:string};
export type CarImage={id:string;car_id:string;image_url:string;storage_path:string;alt_text:string|null;sort_order:number;created_at:string};
type CarInsert={id?:string;name:string;slug:string;year?:number|null;description?:string|null;cover_image_url?:string|null;created_at?:string;updated_at?:string};
type CarImageInsert={car_id:string;image_url:string;storage_path:string;alt_text?:string|null;sort_order?:number;id?:string;created_at?:string};
export type Database={public:{Tables:{cars:{Row:Car;Insert:CarInsert;Update:Partial<Omit<Car,'id'|'created_at'>>;Relationships:[]};car_images:{Row:CarImage;Insert:CarImageInsert;Update:Partial<Omit<CarImage,'id'|'created_at'>>;Relationships:[]}};Views:{[_ in never]:never};Functions:{[_ in never]:never};Enums:{[_ in never]:never};CompositeTypes:{[_ in never]:never}}};
