/**
 * World Cup Explorer — design tokens
 * Pastel palette so the saturated gold (reward/badge) colour stays the loudest thing on screen.
 * Mirrors mockups/shared.css.
 */
export const colors = {
  // Soft pastels for general UI
  sky: '#7ea7da',
  skyDeep: '#5d88c2',
  skyTint: '#e9f1fb',
  grass: '#87c9a4',
  grassDeep: '#63ad84',
  grassTint: '#e7f5ee',
  coral: '#efa59b',
  grape: '#9b8fe0',
  grapeTint: '#eee9fb',

  // Reward gold — kept rich on purpose (badges, Completed state, match day)
  gold: '#ffc83d',
  goldDeep: '#f2a900',
  goldTint: '#fff4d6',

  // Neutrals
  ink: '#2a3850',
  inkSoft: '#74849c',
  paper: '#f6f8fc',
  card: '#ffffff',
  line: '#eaeff6',
  white: '#ffffff',
};

/**
 * Schriften: Fredoka (Display — Überschriften, Zahlen, Banner) + Nunito (Fließtext).
 * Auf Android IMMER die konkrete Gewichts-Familie nennen (fontWeight allein reicht nicht).
 */
export const fonts = {
  display: 'Fredoka_700Bold',
  displaySemi: 'Fredoka_600SemiBold',
  displayMedium: 'Fredoka_500Medium',
  body: 'Nunito_700Bold',
  bodyRegular: 'Nunito_400Regular',
  bodyExtra: 'Nunito_800ExtraBold',
};

export const radius = {
  sm: 14,
  md: 18,
  lg: 22,
  xl: 26,
  pill: 999,
};

export const shadow = {
  card: {
    shadowColor: '#16233a',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
};
