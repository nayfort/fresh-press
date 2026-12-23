interface Values {
  locale: string;
  setLocale: (s: string) => void;
  theme: string;
  toggleTheme: () => void;
  t: (s: string) => string;
  productCount: (n: number) => string;
  dateLocale: string;
}
import { createContext, useContext } from 'react';
export const PreferencesContext = createContext<Values | null>(null);
export const usePreferences = () => {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error('Missing PreferencesProvider');
  return value;
};
