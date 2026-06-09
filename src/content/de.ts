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
  schedule: {
    title: 'Spielplan',
    subtitle: 'Alle Spiele der WM',
  },
  match: {
    back: 'Zurück',
    teams: 'Die Teams',
    capital: 'Hauptstadt',
    continent: 'Kontinent',
    missions: 'Missionen',
    missionsReward: 'Schließe alle Missionen ab und hol dir ein Abzeichen! 🏅',
    watching: 'Schau-Modus',
    watchingDesc: 'Großer Zweitbildschirm: Trikotnummern antippen, während du das Spiel schaust.',
    soon: 'Bald',
    result: 'Endstand',
    kickoff: 'Anstoß',
    exploreCountry: 'Land entdecken',
    notFound: 'Spiel nicht gefunden.',
    days: 'Tage',
    hours: 'Std',
    minutes: 'Min',
  },
};

/** Statische Match-Missionen (noch nicht interaktiv). */
export const matchMissions = [
  { icon: '📍', title: 'Finde das Land auf der Karte' },
  { icon: '🏙️', title: 'Lerne die Hauptstadt' },
  { icon: '🧤', title: 'Entdecke den Torwart' },
  { icon: '🔢', title: 'Finde 5 Trikotnummern' },
];

export const spotlight = {
  // Land + Fakten kommen später aus einem Länder-Datensatz; Land = Deutschlands nächster Gegner.
  fact: 'Lerne das Land von Deutschlands nächstem Gegner kennen! 🌍',
};
