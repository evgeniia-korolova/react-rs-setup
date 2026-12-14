import { useEffect } from 'react';

export function useSyncLocalStorage<T>(value: T, setValue: (value: T) => void): void {
  useEffect(() => {
    setValue(value);
  }, [value, setValue]);
}
