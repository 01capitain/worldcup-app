/**
 * Alle deutschsprachigen UI-Texte an einem Ort.
 * WICHTIG: Die App und alle Inhalte sind auf Deutsch (Nutzerin: Emma, 9 Jahre).
 * Spieldaten liegen in src/data/schedule.json.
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
    nextMatches: 'Nächste Spiele',
    yesterday: 'Gestern',
    results: 'Ergebnisse',
    spotlight: 'Länder-Tipp',
    games: (n: number) => `${n} Spiele`,
    germanyNext: 'Deutschlands nächstes Spiel',
    prepare: 'Spiel vorbereiten',
    exploreCountry: 'Land entdecken',
    discover: 'ENTDECKEN',
    days: 'Tage',
    hours: 'Std',
    minutes: 'Min',
  },
};

export const spotlight = {
  // Land + Fakten kommen später aus einem Länder-Datensatz; Land = Deutschlands nächster Gegner.
  fact: 'Lerne das Land von Deutschlands nächstem Gegner kennen! 🌍',
};
