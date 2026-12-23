import type { CartItem, Variant } from '../../shared/types.js';
interface Values {
  cartItems: CartItem[];
  addToCart: (item: Variant) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, n: number | string) => void;
  clearCart: () => void;
}
import { createContext, useContext } from 'react';

export const CartContext = createContext<Values | null>(null);
export const useCart = () => {
  const value = useContext(CartContext);
  if (!value) throw new Error('Missing CartProvider');
  return value;
};
