import type { Product } from '../../shared/types.js';
interface Values {
  favorites: Product[];
  addFavorite: (item: Product) => void;
  removeFavorite: (id: number) => void;
}
import { createContext, useContext } from 'react';

export const FavoriteContext = createContext<Values | null>(null);
export const useFavorites = () => {
  const value = useContext(FavoriteContext);
  if (!value) throw new Error('Missing FavoriteProvider');
  return value;
};
