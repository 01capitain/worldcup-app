# Badge Design System

Badges are rewards in WM-Entdecker. Treat them as a small design system, not as one-off pictures.
The goal is that Emma immediately understands: grey = not earned yet, gold = earned reward.

## Principles

- **Gold is only for rewards.** Do not use gold for normal cards, buttons, warnings, navigation, or decorative UI.
- **One badge component, many badge definitions.** Prefer data + one reusable renderer over separate custom layouts.
- **Sticker album feel.** Badges should feel collectible, friendly, and tactile, not like formal medals.
- **German, short, child-friendly text.** Badge titles should be scannable for a 9-year-old.
- **Consistent beats unique.** A coherent collection matters more than making every badge visually different.
- **No external image dependency for MVP.** Use flags, emoji, icons, shapes, and theme colors.

## Badge Types

Start with these badge families:

- `countryCompleted` — earned when a country is completed: explored + found on map + quiz passed.
- `squadSpotter` — earned when all 11 shirt numbers are spotted in Watching Mode.
- `matchMaster` — earned when all missions for one match are completed.
- `continentCompleted` — optional later reward when all countries in a continent are completed.
- `special` — rare one-off badges, for example Germany-focused milestones or quiz streaks.

## Data Model

Put static badge definitions in `src/data/badges.ts` or `src/data/badges.json`.

Country badges should be generated from `schedule.json` + `countries.json` where possible, because
there are 48 of them and they share one rule.

Recommended shape:

```ts
export type BadgeType =
  | 'countryCompleted'
  | 'squadSpotter'
  | 'matchMaster'
  | 'continentCompleted'
  | 'special';

export type BadgeDefinition = {
  id: string;
  type: BadgeType;
  title: string;
  description: string;
  icon: string;
  unlockRule: string;
  rewardColor?: 'gold' | 'green' | 'blue';
};
```

Example:

```ts
{
  id: 'country-GER',
  type: 'countryCompleted',
  title: 'Deutschland-Profi',
  description: 'Deutschland entdeckt, gefunden und das Quiz geschafft.',
  icon: '🇩🇪',
  unlockRule: 'country:GER:completed',
  rewardColor: 'gold',
}
```

## Component Contract

Build one reusable component, for example `BadgeView`.

Suggested props:

```ts
type BadgeViewProps = {
  badge: BadgeDefinition;
  state: 'locked' | 'available' | 'earned';
  size?: 'small' | 'medium' | 'large';
};
```

The component owns:

- shape
- color treatment
- lock/earned state
- typography
- icon placement
- accessibility label

Screens should not re-style badges manually. They should pass badge data and state.

## Visual Anatomy

Each badge should use the same basic structure:

- circular or rounded sticker base
- centered icon, flag, or simple symbol
- short title below or inside a compact label
- optional small check/star/ribbon only when earned
- subtle border/shadow so it feels like a sticker

Do not put badges inside heavy nested cards. A badge grid can sit directly on the page or inside one collection section.

## Visual States

Use the discovery-state ladder consistently:

- **Locked / unknown:** soft grey, low contrast, lock icon optional, no gold.
- **Discovered / available:** soft blue accent if the badge can be worked on.
- **Explored / in progress:** soft green accent when partial progress exists.
- **Earned / completed:** gold treatment, check/star/ribbon, strongest reward feedback.

Only the earned/completed state may use gold.

## Text Rules

Badge titles should be short:

- `Deutschland-Profi`
- `Karten-Finderin`
- `Trikot-Späherin`
- `Match-Meisterin`
- `Europa-Sammlerin`

Descriptions should explain the achievement in one sentence:

- `Du hast Deutschland entdeckt, auf der Karte gefunden und das Quiz geschafft.`
- `Du hast alle 11 Rückennummern in diesem Spiel entdeckt.`

Avoid abstract words like achievement, milestone, objective, or completion in UI copy.

## Unlock Rules

The persistence layer stores progress. Badge unlocks should be derived from progress, not manually toggled in screens.

Known rules:

- Country badge: `explored && foundOnMap && quizPassed`
- Squad Spotter: all required shirt numbers for both teams or for the selected team are marked found; decide exact scope when Watching Mode is built.
- Match Master: all missions for a match are completed.
- Continent badge: every country in that continent has completed state.

Keep rules monotonic: once earned, a badge should not disappear unless the user resets progress.

## Implementation Notes

- Generate 48 country badge definitions from team/country data instead of writing them by hand.
- Use theme tokens from `src/theme.ts`; add badge-specific tokens there if needed.
- Keep locked badges visible in collection views so Emma can see what is still possible.
- Use big tap targets; badge grid items should be comfortable on Android.
- Add accessible labels, for example `Abzeichen Deutschland-Profi, geschafft`.
- Make earned badge animations short and optional; do not block navigation.

## What Not To Do

- Do not create 48 separate PNG badge files for MVP.
- Do not use gold for partial progress.
- Do not make every badge a different shape.
- Do not rely on tiny text inside the badge art.
- Do not hide locked badges completely from collection screens.
- Do not let individual screens invent their own badge colors or layout.
