/**
 * Spielplan-Datenschicht.
 * Echte Daten liegen in `schedule.json`.
 *
 * Struktur: Teams (mit Gruppe) und Venues sind Lexika (per Kürzel/Key).
 * Spiele referenzieren `home`/`away` (Team-Kürzel) und `venue` (Venue-Key).
 * `date`/`time` sind bereits Europe/Berlin. Spielstände nur bei status "finished".
 */
import countriesRaw from './countries.json';
import quizRaw from './quiz.json';
import rostersRaw from './rosters.json';
import raw from './schedule.json';

export type Team = { name: string; flag: string; group: string };
export type Venue = {
  city: string;
  stadium: string;
  fifaName?: string;
  country?: string;
  capacity?: number;
};
export type Match = {
  id: string;
  date: string; // YYYY-MM-DD (Berlin)
  time: string; // HH:MM (Berlin)
  timeZone?: string;
  stage: string;
  group: string;
  home: string; // team code
  away: string; // team code
  venue: string; // venue key
  status: 'scheduled' | 'finished';
  score: { home: number | null; away: number | null };
};
type Schedule = {
  tournament: string;
  germanyCode: string;
  today?: string; // optionaler Test-Override; sonst nutzt die App das Gerätedatum
  timeZone?: string;
  teams: Record<string, Team>;
  venues: Record<string, Venue>;
  matches: Match[];
};

const data = raw as Schedule;

const UNKNOWN_TEAM: Team = { name: '???', flag: '🏳️', group: '?' };
const UNKNOWN_VENUE: Venue = { city: '???', stadium: '???' };

export function team(code: string): Team {
  return data.teams[code] ?? UNKNOWN_TEAM;
}

export type Country = {
  continent: string;
  capital: string;
  population: string;
  language: string;
  currency: string;
  neighbors: string[];
  funFacts: string[];
  football: {
    nickname: string;
    famousPlayer: string;
    bestWorldCup: string;
    fact: string;
  };
};
const countries = (countriesRaw as { countries: Record<string, Country> }).countries;

/** Länder-Infos per Team-Kürzel; undefined wenn noch nicht erfasst. */
export function country(code: string): Country | undefined {
  return countries[code];
}

export type Player = { jerseyNumber: number; name: string; primaryPosition: string };
const rosters = (rostersRaw as { rosters: Record<string, { players: Player[] }> }).rosters;
export function playerByNumber(code: string, n: number): Player | undefined {
  return rosters[code]?.players?.find((p) => p.jerseyNumber === n);
}

export type QuizQuestion = { question: string; choices: string[]; correctAnswer: string };
const quizzes = (quizRaw as { quizzes: Record<string, QuizQuestion[]> }).quizzes;
export function quiz(code: string): QuizQuestion[] {
  return quizzes[code] ?? [];
}

/** Alle Team-/Länder-Kürzel. */
export const allCountryCodes: string[] = Object.keys(data.teams);

/** Basis-Kontinent (ohne Klammer-Zusatz wie „(Karibik)"). */
export function continentOf(code: string): string {
  return (country(code)?.continent ?? 'Andere').split(' (')[0];
}

/** Länder nach Kontinent gruppiert (alphabetisch, Codes nach Teamname sortiert). */
export function countriesByContinent(): { continent: string; codes: string[] }[] {
  const map: Record<string, string[]> = {};
  for (const code of allCountryCodes) {
    const cont = continentOf(code);
    (map[cont] ??= []).push(code);
  }
  return Object.keys(map)
    .sort()
    .map((continent) => ({
      continent,
      codes: map[continent].sort((a, b) => team(a).name.localeCompare(team(b).name)),
    }));
}
export function venue(key: string): Venue {
  return data.venues[key] ?? UNKNOWN_VENUE;
}

export const allMatches: Match[] = data.matches;

export function matchById(id: string): Match | undefined {
  return data.matches.find((m) => m.id === id);
}

const byTime = (a: Match, b: Match) => a.time.localeCompare(b.time);
const byDateTime = (a: Match, b: Match) =>
  `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`);

function previousDay(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

/**
 * „Heute" als Berliner Kalendertag. Standardmäßig das Gerätedatum (das Gerät
 * steht in DE auf Berliner Zeit). `today` in der JSON ist nur ein Test-Override.
 */
function deviceToday(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export const today = data.today ?? deviceToday();

export const todayMatches: Match[] = data.matches.filter((m) => m.date === today).sort(byTime);

export const yesterdayMatches: Match[] = data.matches
  .filter((m) => m.date === previousDay(today))
  .sort(byTime);

/** Falls heute keine Spiele sind: der nächste Tag mit Spielen (ab heute). */
export const nextMatchDay: { date: string; matches: Match[] } | null = (() => {
  const dates = [...new Set(data.matches.filter((m) => m.date >= today).map((m) => m.date))].sort();
  const d = dates[0];
  if (!d) return null;
  return { date: d, matches: data.matches.filter((m) => m.date === d).sort(byTime) };
})();

/** Nächstes (noch nicht gespieltes) Deutschland-Spiel. */
export const germanyNextMatch: Match | undefined = data.matches
  .filter((m) => (m.home === data.germanyCode || m.away === data.germanyCode) && m.status !== 'finished')
  .sort(byDateTime)[0];

/** Deutschlands nächster Gegner (für den Länder-Tipp). */
export const germanyNextOpponentCode: string | undefined = germanyNextMatch
  ? germanyNextMatch.home === data.germanyCode
    ? germanyNextMatch.away
    : germanyNextMatch.home
  : undefined;
export const germanyNextOpponent: Team | undefined = germanyNextOpponentCode
  ? team(germanyNextOpponentCode)
  : undefined;

/** Anstoß als echtes Datum (Berlin = CEST/+02:00 im Turniersommer). */
export function kickoffDate(m: Match): Date {
  return new Date(`${m.date}T${m.time}:00+02:00`);
}

/** Nachtspiel: Anstoß zwischen 22:00 und 05:59 (Berliner Zeit). */
export function isNightKickoff(time: string): boolean {
  const hour = parseInt(time.slice(0, 2), 10);
  return Number.isFinite(hour) && (hour >= 22 || hour < 6);
}

/** Alle Spiele nach Tag gruppiert (chronologisch). */
export function matchesByDay(): { date: string; matches: Match[] }[] {
  const days = [...new Set(data.matches.map((m) => m.date))].sort();
  return days.map((date) => ({
    date,
    matches: data.matches.filter((m) => m.date === date).sort(byTime),
  }));
}

const WEEKDAYS_DE = ['So.', 'Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.'];
const MONTHS_DE = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
];
export function formatGermanDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  return `${WEEKDAYS_DE[d.getUTCDay()]} ${d.getUTCDate()}. ${MONTHS_DE[d.getUTCMonth()]}`;
}
