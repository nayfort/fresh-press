import type { Customer } from '../../shared/types.js';
interface Values {
  user: Customer | null;
  setUser: (user: Customer | null) => void;
  loading: boolean;
  error: string;
}
import { createContext, useContext } from 'react';
export const AuthContext = createContext<Values | null>(null);
export const useAuth = () => {
  const value = useContext(AuthContext);
  if (!value) throw new Error('Missing AuthProvider');
  return value;
};
