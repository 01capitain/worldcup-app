import { useEffect, useState } from 'react';

export type Countdown = { days: string; hours: string; minutes: string; isFuture: boolean };

/** Tickender Countdown bis `target`. Gibt null zurück, wenn kein Ziel gesetzt ist. */
export function useCountdown(target?: Date): Countdown | null {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (!target) return null;
  const remaining = target.getTime() - now;
  let diff = Math.max(0, remaining);
  const days = Math.floor(diff / 86_400_000);
  diff -= days * 86_400_000;
  const hours = Math.floor(diff / 3_600_000);
  diff -= hours * 3_600_000;
  const minutes = Math.floor(diff / 60_000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return { days: pad(days), hours: pad(hours), minutes: pad(minutes), isFuture: remaining > 0 };
}
