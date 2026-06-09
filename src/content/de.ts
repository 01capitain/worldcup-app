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

export const pass = {
  title: 'Mein Reisepass',
  subtitle: 'Sammle Länder und Abzeichen',
  stats: { discovered: 'Entdeckt', explored: 'Erkundet', completed: 'Geschafft', badges: 'Abzeichen' },
  facts: { capital: 'Hauptstadt', population: 'Einwohner', language: 'Sprache', currency: 'Währung', continent: 'Kontinent' },
  geography: 'Geografie',
  neighbors: 'Nachbarländer',
  noNeighbors: 'Insel – keine direkten Nachbarn 🏝️',
  football: 'Fußball',
  nickname: 'Spitzname',
  famousPlayer: 'Star-Spieler',
  bestWorldCup: 'Beste WM',
  funFacts: 'Wusstest du?',
  checklist: 'Dein Fortschritt',
  cl: { read: 'Steckbrief gelesen', map: 'Auf der Karte gefunden', quiz: 'Quiz bestanden' },
  findOnMap: '🗺️ Auf der Karte suchen',
  startQuiz: '❓ Quiz starten',
  badgeName: (name: string) => `${name}-Entdecker`,
  badgeHint: 'Schließe alle 3 Aufgaben ab und hol dir das Abzeichen!',
  states: { unknown: 'Unbekannt', discovered: 'Entdeckt', explored: 'Erkundet', completed: 'Geschafft' },
  locked: 'Noch nicht entdeckt',
};

export const quizUi = {
  title: 'Länder-Quiz',
  progress: (i: number, n: number) => `Frage ${i} von ${n}`,
  correct: 'Richtig! 🎉',
  wrong: 'Fast! Versuch es nochmal. 💪',
  done: 'Quiz geschafft! 🏆',
  doneHint: 'Du hast alle Fragen richtig beantwortet.',
  close: 'Schließen',
  next: 'Weiter',
};

export const mapUi = {
  title: 'Weltkarte',
  subtitle: 'Tippe ein Land an und entdecke es',
  legend: { unknown: 'Unbekannt', discovered: 'Entdeckt', explored: 'Erkundet', completed: 'Geschafft' },
  findTitle: 'Finde das Land! 🔍',
  findPrompt: (name: string) => `Wo liegt ${name}?`,
  findStart: '🔍 Finde ein Land',
  findCorrect: 'Super, gefunden! 🎉',
  findWrong: 'Daneben – versuch es nochmal!',
  findDoneAll: 'Du hast schon alle Länder auf der Karte gefunden! 🏅',
  cancel: 'Abbrechen',
};

export const watchUi = {
  title: 'Schau-Modus',
  subtitle: 'Tippe die Nummern an, die du im Spiel entdeckst',
  found: (f: number, n: number) => `${f} / ${n} gefunden`,
  remaining: (r: number) => `Noch ${r} Nummern bis zum Abzeichen!`,
  squadTitle: 'Squad Spotter',
  squadDone: (name: string) => `Alle 11 von ${name} gefunden! 🏆`,
  done: 'Fertig',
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
