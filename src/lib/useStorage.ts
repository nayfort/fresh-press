import { useEffect, useState } from 'react';

export function useStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
      return saved !== null &&
        (Array.isArray(initialValue)
          ? Array.isArray(saved)
          : typeof saved === typeof initialValue)
        ? saved
        : initialValue;
    } catch {
      return initialValue;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* State remains usable when storage is unavailable. */
    }
  }, [key, value]);
  return [value, setValue] as const;
}
