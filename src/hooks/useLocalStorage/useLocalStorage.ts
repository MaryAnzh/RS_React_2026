import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';

function readValue<T>(key: string, fallback: T, isValid: (value: unknown) => value is T): T {
  let parsed: unknown;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    parsed = JSON.parse(raw);
  } catch (error) {
    console.error(`useLocalStorage: cannot read "${key}"`, error);
    return fallback;
  }
  if (isValid(parsed)) return parsed;
  console.error(`useLocalStorage: invalid data in "${key}", using fallback`);
  return fallback;
}

export function useLocalStorage<T>(
  key: string,
  fallback: T,
  isValid: (value: unknown) => value is T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => readValue(key, fallback, isValid));
  const hasUpdates = useRef(false);

  const update = useCallback<Dispatch<SetStateAction<T>>>((action) => {
    hasUpdates.current = true;
    setValue(action);
  }, []);

  useEffect(() => {
    // Until the first update, the value came from storage or fallback; writing it back could overwrite broken data.
    if (!hasUpdates.current) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`useLocalStorage: cannot write "${key}"`, error);
    }
  }, [key, value]);

  return [value, update];
}
