# Project Context — WM-Entdecker

Quick-orientation reference. For the full plan + status see **[ROADMAP.md](./ROADMAP.md)**;
for design comps see **[mockups/](./mockups/)**.

## What it is
A German-language FIFA WM 2026 companion app for **Emma (9)**. Follow matches (especially
Germany), discover countries & geography, collect passport badges. Feel: **travel passport +
sticker album**. Not a betting/score-prediction app.

## Hard constraints
- **German only** — all UI + content. Copy in `src/content/de.ts`, data in `src/data/`.
- **No live scores** — today's games show kickoff time only; only past days may show results. Schedule never reacts to live state.
- **Pastel palette, gold = reward** — soft UI so gold (badges / Completed) stays special. Never reuse gold for non-reward UI.
- **Child-friendly** — visual over text, big tap targets, safe, positive, rewards exploration.

## Platform & distribution
- Dev on Mac → test on **Stephan's iPhone via Expo Go** (Expo SDK 54).
- **Emma is on Android** = the real target → ship a free **APK** (EAS Build) + OTA (EAS Update). No Apple fee; Google Play only if we ever want the store ($25 one-time).
- Stack: Expo / React Native, expo-router (file-based routes), TypeScript, AsyncStorage (planned).

## File map
- `src/app/` — routes: `index.tsx` (Home), `spiele/index.tsx` (schedule), `spiele/[id].tsx` (match detail), `pass.tsx` + `karte.tsx` (placeholders), `_layout.tsx` (tabs).
- `src/theme.ts` — pastel design tokens. `src/components/kit.tsx` — UI kit (Card, Pill, Flag, Button, SectionTitle).
- `src/components/match-card.tsx`, `src/hooks/use-countdown.ts` — shared.
- `src/data/` — `schedule.json`, `countries.json`, `quiz.json`, `index.ts` (selectors + lookups).

## Data shapes (keyed by team code, e.g. GER, CUW)
- **schedule.json**: `teams{code:{name,flag,group}}`, `venues{key:{city,stadium,...}}`, `matches[{id,date,time,group,home,away,venue,status,score}]`. Times pre-converted to Europe/Berlin.
- **countries.json**: `countries{code:{continent,capital,population,language,currency,neighbors[],funFacts[],football{nickname,famousPlayer,bestWorldCup,fact}}}`. All 48 filled.
- **quiz.json**: `quizzes{code:[{question,choices[],correctAnswer}]}` (correctAnswer = exact choice string).

## Resolved decisions (grilled 2026-06-09)
- **Persistence**: AsyncStorage — one local progress blob.
- **Discovery-state ladder** (monotonic): Discovered = open a match with the team · Explored = open passport page · **Completed = Explored + found-on-map + quiz passed**.
- **World Map** = stylised continent **sticker album** (not a precise geo map). "Find this country" = pick the right sticker from its continent → sets found-on-map.
- **Quiz**: pass = all correct, unlimited retries, instant feedback; lives on the passport page.
- **Missions**: refine each type individually as introduced.
- **Match-day hero**: festive but NOT gold ("Heute Spieltag!" badge). **Night games (00:00–06:00)**: show Berlin time + 🌙. **Match detail**: both teams, double space per country. **Detail nav**: same behavior from Home and schedule. **Country images**: none for MVP.
- **Badges so far**: Länder-Abzeichen (Completed), Squad Spotter (all 11 numbers), Match Master (all match missions).

## Build order
0. **Persistence + state-engine** (prerequisite) — AsyncStorage blob `{ countries:{[code]:{discovered,explored,foundOnMap,quizPassed}}, badges[], missions{}, numbers{} }`; context provider; derive state.
1. **Country Explorer / passport** (`/pass` + `/pass/[code]`, facts, checklist, quiz).
2. **World Map** (sticker album + find-country challenge).
3. **Watching Mode** → 4. **Interactive missions**.

## Current status
✅ Home, Match Center (schedule + detail), full data layer (48 teams/countries/quizzes), pastel theme, tabs.
🟡 Pass & Karte placeholders, missions static, Watching Mode not built.

**Fonts:** Fredoka (display) + Nunito (body) — tokens in `src/theme.ts` (`fonts`), loaded in `_layout.tsx`. On Android always use the explicit weighted family (e.g. `Fredoka_700Bold`), not `fontWeight`.
