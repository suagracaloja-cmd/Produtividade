import { useEffect, useState } from 'react';

/** Valor "atrasado": só muda depois que `value` fica estável por `ms` (evita uma consulta por tecla). */
export function useDebounced<T>(value: T, ms = 350): T {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}
