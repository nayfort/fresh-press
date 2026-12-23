import type { catalog } from './catalog.js';
export type Product = (typeof catalog)[number] & { img?: string };
export interface Artwork {
  id: string;
  name: string;
  url: string;
}
export type Designs = Record<string, Artwork>;
export interface Variant extends Product {
  selectedSize: string;
  designs: Designs;
}
export interface OrderLine extends Variant {
  quantity: number;
}
export interface CartItem extends OrderLine {
  key: string;
}
export interface Order {
  id: string;
  number: string;
  createdAt: string;
  status: string;
  items: OrderLine[];
  total: number;
  fullName: string;
  address: string;
  phone: string;
  comment: string;
}
export interface Customer {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
}
