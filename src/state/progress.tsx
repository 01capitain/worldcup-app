/**
 * Fortschritt (lokal, AsyncStorage). Einzige Quelle der Wahrheit für Entdeckungs-Status.
 *
 * Status-Leiter (monoton):
 *   unknown → discovered (Spiel mit dem Team geöffnet)
 *            → explored  (Länderpass geöffnet)
 *            → completed (explored + auf Karte gefunden + Quiz bestanden)
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { View } from 'react-native';

import { colors } from '@/theme';

const STORAGE_KEY = 'wm-progress-v1';

export type CountryState = 'unknown' | 'discovered' | 'explored' | 'completed';
type CountryProgress = {
  discovered?: boolean;
  explored?: boolean;
  foundOnMap?: boolean;
  quizPassed?: boolean;
};
type Progress = {
  countries: Record<string, CountryProgress>;
  numbers: Record<string, number[]>; // key `${matchId}:${teamCode}` → gefundene Nummern
};
const EMPTY: Progress = { countries: {}, numbers: {} };

function deriveState(p?: CountryProgress): CountryState {
  if (!p) return 'unknown';
  if (p.explored && p.foundOnMap && p.quizPassed) return 'completed';
  if (p.explored) return 'explored';
  if (p.discovered) return 'discovered';
  return 'unknown';
}

type Ctx = {
  countryState: (code: string) => CountryState;
  progressOf: (code: string) => CountryProgress;
  counts: { discovered: number; explored: number; completed: number; badges: number };
  markDiscovered: (codes: string[]) => void;
  openPassport: (code: string) => void;
  markFoundOnMap: (code: string) => void;
  markQuizPassed: (code: string) => void;
  foundNumbers: (matchId: string, team: string) => number[];
  toggleNumber: (matchId: string, team: string, n: number) => void;
};
const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setProgress({ ...EMPTY, ...JSON.parse(raw) });
      } catch {
        // ignore corrupt storage; start fresh
      }
      setHydrated(true);
    })();
  }, []);

  useEffect(() => {
    if (hydrated) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress)).catch(() => {});
  }, [progress, hydrated]);

  const patchCountry = useCallback((code: string, patch: CountryProgress) => {
    setProgress((prev) => {
      const cur = prev.countries[code] ?? {};
      const next = { ...cur, ...patch };
      const unchanged = (Object.keys(next) as (keyof CountryProgress)[]).every(
        (k) => next[k] === cur[k],
      );
      if (unchanged) return prev;
      return { ...prev, countries: { ...prev.countries, [code]: next } };
    });
  }, []);

  const markDiscovered = useCallback((codes: string[]) => {
    setProgress((prev) => {
      let changed = false;
      const countries = { ...prev.countries };
      for (const code of codes) {
        if (!countries[code]?.discovered) {
          countries[code] = { ...countries[code], discovered: true };
          changed = true;
        }
      }
      return changed ? { ...prev, countries } : prev;
    });
  }, []);

  const openPassport = useCallback(
    (code: string) => patchCountry(code, { discovered: true, explored: true }),
    [patchCountry],
  );
  const markFoundOnMap = useCallback(
    (code: string) => patchCountry(code, { foundOnMap: true }),
    [patchCountry],
  );
  const markQuizPassed = useCallback(
    (code: string) => patchCountry(code, { quizPassed: true }),
    [patchCountry],
  );

  const foundNumbers = useCallback(
    (matchId: string, team: string) => progress.numbers[`${matchId}:${team}`] ?? [],
    [progress.numbers],
  );
  const toggleNumber = useCallback((matchId: string, team: string, n: number) => {
    setProgress((prev) => {
      const key = `${matchId}:${team}`;
      const arr = prev.numbers[key] ?? [];
      const next = arr.includes(n) ? arr.filter((x) => x !== n) : [...arr, n].sort((a, b) => a - b);
      return { ...prev, numbers: { ...prev.numbers, [key]: next } };
    });
  }, []);

  const counts = useMemo(() => {
    let discovered = 0;
    let explored = 0;
    let completed = 0;
    for (const code in progress.countries) {
      const s = deriveState(progress.countries[code]);
      if (s === 'discovered') discovered++;
      else if (s === 'explored') explored++;
      else if (s === 'completed') completed++;
    }
    let squad = 0;
    for (const key in progress.numbers) {
      if (progress.numbers[key].length >= 11) squad++;
    }
    return { discovered, explored, completed, badges: completed + squad };
  }, [progress]);

  const value = useMemo<Ctx>(
    () => ({
      countryState: (code) => deriveState(progress.countries[code]),
      progressOf: (code) => progress.countries[code] ?? {},
      counts,
      markDiscovered,
      openPassport,
      markFoundOnMap,
      markQuizPassed,
      foundNumbers,
      toggleNumber,
    }),
    [progress, counts, markDiscovered, openPassport, markFoundOnMap, markQuizPassed, foundNumbers, toggleNumber],
  );

  if (!hydrated) return <View style={{ flex: 1, backgroundColor: colors.paper }} />;
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Ctx {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}

export const COUNTRY_STATE_COLOR: Record<CountryState, string> = {
  unknown: colors.line,
  discovered: colors.sky,
  explored: colors.grass,
  completed: colors.gold,
};
