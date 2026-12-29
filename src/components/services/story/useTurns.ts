import { useEffect } from 'react';

/** Shows each option in turn while `running`. */
export function useTurns<T extends string>(options: readonly { id: T }[], value: T, onChange: (id: T) => void, running: boolean, ms: number) {
  useEffect(() => {
    if (!running) return;
    const next = options[(options.findIndex((o) => o.id === value) + 1) % options.length];
    const timer = window.setTimeout(() => onChange(next.id), ms);
    return () => window.clearTimeout(timer);
  }, [options, value, onChange, running, ms]);
}
