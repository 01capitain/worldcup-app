/**
 * Alle deutschsprachigen Texte & Beispieldaten an einem Ort.
 * WICHTIG: Die App und alle Inhalte sind auf Deutsch (Nutzerin: Emma, 9 Jahre).
 * Spielstände gibt es nur für vergangene Tage (z. B. "Gestern"), nie live.
 */

export const ui = {
  appName: 'WM-Entdecker',
  tabs: {
    start: 'Start',
    matches: 'Spiele',
    passport: 'Pass',
    map: 'Karte',
  },
  home: {
    greeting: 'Hallo Emma!',
    todayMatches: 'Spiele heute',
    yesterday: 'Gestern',
    results: 'Ergebnisse',
    spotlight: 'Länder-Tipp',
    games: (n: number) => `${n} Spiele`,
    germanyNext: 'Deutschlands nächstes Spiel',
    matchDay: 'Spieltag',
    kickoffSoon: 'Gleich geht’s los – mach dich bereit!',
    prepare: 'Spiel vorbereiten',
    openMatch: 'Spiel öffnen',
    exploreCountry: 'Land entdecken',
    discover: 'ENTDECKEN',
    kickoffAt: (t: string) => `Anstoß ${t}`,
    final: 'Endstand',
    days: 'Tage',
    hours: 'Std',
    minutes: 'Min',
    seconds: 'Sek',
    localTime: 'Ortszeit',
  },
};

export type Team = { name: string; flag: string };
export type Match = {
  id: string;
  time: string;
  home: Team;
  away: Team;
  homeScore?: number;
  awayScore?: number;
};

// Beispieldaten (später aus echtem Spielplan)
export const germanyNextMatch = {
  home: { name: 'Deutschland', flag: '🇩🇪' },
  away: { name: 'Mexiko', flag: '🇲🇽' },
  group: 'Gruppe E',
  city: 'Mexiko-Stadt',
  stadium: 'Estadio Azteca',
  countdown: { days: '02', hours: '14', minutes: '30' },
};

export const todayMatches: Match[] = [
  { id: 'bra-jpn', time: '13:00', home: { name: 'Brasilien', flag: '🇧🇷' }, away: { name: 'Japan', flag: '🇯🇵' } },
  { id: 'fra-nga', time: '16:00', home: { name: 'Frankreich', flag: '🇫🇷' }, away: { name: 'Nigeria', flag: '🇳🇬' } },
  { id: 'arg-kor', time: '20:00', home: { name: 'Argentinien', flag: '🇦🇷' }, away: { name: 'Südkorea', flag: '🇰🇷' } },
];

export const yesterdayMatches: Match[] = [
  { id: 'esp-mar', time: 'FT', home: { name: 'Spanien', flag: '🇪🇸' }, away: { name: 'Marokko', flag: '🇲🇦' }, homeScore: 2, awayScore: 1 },
  { id: 'eng-por', time: 'FT', home: { name: 'England', flag: '🏴' }, away: { name: 'Portugal', flag: '🇵🇹' }, homeScore: 0, awayScore: 0 },
];

export const spotlight = {
  country: 'Mexiko',
  flag: '🇲🇽',
  fact: 'Wusstest du? Mexiko-Stadt liegt 2.240 m hoch in den Bergen – dort brauchen die Spieler extra viel Puste! 🏔️',
};
