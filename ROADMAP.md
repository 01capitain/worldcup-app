# WM-Entdecker — Roadmap

A living plan for the World Cup Explorer app. Tracks what's done, what's next, and
**open questions to resolve before building** so we don't implement the wrong thing.

> Status legend: ✅ done · 🟡 partial / placeholder · ⬜ not started · 🔶 needs a decision first

---

## 1. Product in one line

A playful, German-language WM 2026 companion for **Emma (9)** — follow matches (especially
Germany), discover countries & geography, and collect passport badges. **Not** a betting or
score-prediction app. Feel: travel passport + sticker album.

## 2. Hard constraints (don't break these)

- **German only** — all UI + content in German. Copy lives in `src/content/de.ts`; data in `src/data/`.
- **No live scores** — today's games show kickoff time only; finished games (past days) may show a result. Schedule never reacts to live state.
- **Pastel palette, gold = reward** — general UI stays soft so gold (badges / Completed) pops. Don't reuse gold for non-reward UI.
- **Child-friendly** — visual over text, big tap targets, safe & positive, reward exploration.

## 3. Platform & distribution

- Dev on Mac → test on **Stephan's iPhone via Expo Go** (SDK 54).
- **Emma is on Android** = the real target. Ship a free **APK** (EAS Build) + OTA updates (EAS Update). No Apple fee; no Google fee unless we later want the Play Store ($25 one-time).
- Stack: Expo / React Native, expo-router (file-based), TypeScript.

---

## 4. Current status

### ✅ Foundation
- Expo app on SDK 54, light-mode locked, 4-tab nav (Start / Spiele / Pass / Karte).
- Pastel design tokens (`src/theme.ts`) + UI kit (`src/components/kit.tsx`: Card, Pill, Flag, Button, SectionTitle).
- Shared `MatchCard` component and `useCountdown` hook.

### ✅ Data layer (`src/data/`)
- `schedule.json` — full WM 2026: 48 teams (with group), 16 venues, 72 matches. Times pre-converted to Europe/Berlin.
- `countries.json` — facts for **all 48** countries (continent, capital, population, language, currency, neighbors, funFacts[], football{}).
- `index.ts` — selectors: today/yesterday/next matchday, Germany's next match & opponent, group-by-day, `matchById`, `team`/`venue`/`country` lookups, device-date logic, German date formatting.

### ✅ Home (`/`)
- Greeting, Germany hero banner with live countdown → match detail.
- "Spiele heute" (falls back to "Nächste Spiele" + date when none today), "Gestern" with results, Länder-Tipp (follows Germany's next opponent, real funFact).

### ✅ Match Center
- **Schedule** (`/spiele`) — all matches grouped by matchday.
- **Detail** (`/spiele/[id]`) — header (teams, kickoff+countdown or final score, venue), "Die Teams" with real country facts, 🟡 static missions, 🟡 "Schau-Modus" CTA marked *Bald*.

### 🟡 Placeholders
- **Pass** (`/pass`) — Country Explorer: placeholder screen only.
- **Karte** (`/karte`) — World Map: placeholder screen only.
- Match **missions** — visible but not interactive.
- **Watching Mode** — not built.

---

## 5. What's next (proposed order)

### Milestone A — Country Explorer (passport) ⬜
The richest payoff for the country data we already have.
- Per-country passport page: facts grid, geography (neighbors), football section, fun facts.
- Progress checklist + a collectible badge per country.
- Route model: `/pass` overview (collection) + `/pass/[code]` detail. Wire existing "Land entdecken" buttons to `/pass/[code]`.
- 🔶 Needs: progress persistence (see Cross-cutting) and the checklist criteria (what counts as "explored" vs "completed").

### Milestone B — World Map ⬜
The collection album / progression view.
- Tappable countries colored by discovery state (Unknown→grey, Discovered→blue, Explored→green, Completed→gold).
- Global progress summary (counts + badges).
- 🔶 **Decision needed**: real interactive world map (SVG / `react-native-svg`, heavier) vs. the stylised continent-blob map from the mockups (lighter, more playful, less geographically precise). For a 9-year-old the stylised version may be better — confirm.

### Milestone C — Watching Mode ⬜
Second-screen live experience from `/spiele/[id]`.
- Big 1–11 number trackers per team, tap-to-found, progress saved, badge on full set ("Squad Spotter").
- 🔶 Needs: persistence per match+team; decide whether it's a full-screen route (`/spiele/[id]/watch`) or modal.

### Milestone D — Interactive missions ⬜
Make the match missions real and rewarding.
- Tappable completion, persisted per match, feeds the "Match Master" badge.
- 🔶 Some missions depend on other screens (e.g. "Find the country on the map" needs World Map; "Learn the capital" could link to the passport). Define each mission's completion trigger before building.

---

## 6. Cross-cutting (needed before A–D feel real)

- **Persistence** ⬜🔶 — discovered/explored/completed states, badges, mission/number progress. Likely `expo-sqlite` or `AsyncStorage` (@react-native-async-storage). Pick one and define the storage shape. This unblocks most gamification.
- **Discovery-state engine** ⬜🔶 — single source of truth that derives a country's state from actions (encountered in a match = Discovered; opened passport = Explored; all objectives = Completed). Both Passport and World Map read from it.
- **Badges model** ⬜ — list of badges, unlock rules, where they're displayed.
- **Fonts** ⬜ — currently system font. Add the rounded playful font (Baloo 2 / Nunito via `@expo-google-fonts`) to match the mockups' feel. Low effort, high visual impact.
- **Android pass** ⬜ — verify layouts on Emma's Android (Expo Go), not just iPhone.

---

## 7. Open questions / refinements to resolve first

| # | Topic | Question |
|---|-------|----------|
| 1 | World map style | Real SVG map vs. stylised blob map? (Milestone B blocker) |
| 2 | Persistence tech | `expo-sqlite` vs `AsyncStorage`? (blocks all progress features) |
| 3 | Discovery states | Exact rules for Discovered / Explored / Completed per country |
| 4 | Mission triggers | What action completes each of the 4 match missions? |
| 5 | Early-morning kickoffs | Some games are 03:00 Berlin — how to present to a 9-year-old? (hide / "nachts" badge / show in local US time?) |
| 6 | Match-day hero color | Hero turns gold on match day — but gold is the reward color. Keep, or use a different treatment? |
| 7 | Teams in match detail | Show both countries, or opponent-only for Germany matches? (currently both) |
| 8 | Detail navigation | Match detail inside the Spiele tab stack (current) vs full-screen modal from Home |
| 9 | Country assets | Do we want per-country images/illustrations? If so, where do they come from? |

## 8. Later / nice-to-have

- Onboarding (name entry, pick favourite team — currently hard-coded "Emma").
- Notifications before Germany matches (Phase 2, needs standalone build).
- Tournament progression beyond group stage (knockout bracket) — `schedule.json` `stage` field is ready.
- Real schedule/score source instead of hand-maintained JSON.
- Sound / haptics on rewards.

## 9. Phase 2 — getting it onto Emma's phone

- `eas.json` build profile for an installable **APK** (internal distribution).
- First EAS build + sideload to Emma's Android.
- EAS Update channel so design/content changes push over-the-air.
