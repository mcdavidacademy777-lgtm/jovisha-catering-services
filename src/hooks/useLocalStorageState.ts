import { useCallback, useEffect, useState } from 'react';

export function useLocalStorageState<T>(
  storageKey: string,
  initialValue: T | (() => T),
  reconcile?: (stored: T, fresh: T) => T
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  const resolveInitial = useCallback((): T => {
    return typeof initialValue === 'function'
      ? (initialValue as () => T)()
      : initialValue;
  }, [initialValue]);

  const [state, setState] = useState<T>(() => {
    const fresh = resolveInitial();
    if (typeof window === 'undefined') {
      return fresh;
    }

    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) {
        return fresh;
      }
      const parsed = JSON.parse(raw) as T;
      return reconcile ? reconcile(parsed, fresh) : parsed;
    } catch {
      return fresh;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private-browsing errors gracefully
    }
  }, [storageKey, state]);

  const reset = useCallback(() => {
    const fresh = resolveInitial();
    setState(fresh);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage errors
    }
  }, [resolveInitial, storageKey]);

  return [state, setState, reset];
}
