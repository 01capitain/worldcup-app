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
- `quiz.json` — per-team-code MC quizzes: `{ question, choices[], correctAnswer }` (correctAnswer = exact choice string). Authored by Stephan.
- `rosters.json` — current WM roster data per team: players with jersey number, name, primary position.
- `index.ts` — selectors: today/yesterday/next matchday, Germany's next match & opponent, group-by-day, `matchById`, `team`/`venue`/`country` lookups, device-date logic, German date formatting.

### ✅ Home (`/`)
- Greeting, Germany hero banner with live countdown → match detail.
- "Spiele heute" (falls back to "Nächste Spiele" + date when none today), "Gestern" with results, Länder-Tipp (follows Germany's next opponent, real funFact).

### ✅ Match Center
- **Schedule** (`/spiele`) — all matches grouped by matchday.
- **Detail** (`/spiele/[id]`) — header (teams, kickoff+countdown or final score, venue), "Die Teams" with real country facts, 🟡 static missions, 🟡 "Schau-Modus" CTA marked *Bald*.

### ✅ Progress engine (Milestone 0)
- AsyncStorage store + `ProgressProvider` (`src/state/progress.tsx`); state ladder live (open match → discovered, open passport → explored, found-on-map + quiz → completed); number tracking for Watching Mode.

### ✅ Country Explorer (Milestone A)
- `/pass` overview (stats + continents via `CountryChip`) + `/pass/[code]` detail (facts, geography, football, fun facts, checklist, badge). Country quiz modal (all-correct, retries). Badge system per `badge-design-system.md` (`badges.ts` + `BadgeView`).

### ✅ World Map (Milestone B)
- `/karte` stylised continent sticker album (colored by state, legend, shared `ProgressStats`) + "Finde ein Land" challenge (sets found-on-map; deep-linked from passport).

### ✅ Watching Mode (Milestone C)
- `/spiele/[id]/watch` dark second screen: team toggle, 1–11 trackers (persisted, player names from `rosters.json`), Squad-Spotter badge.

### 🟡 Placeholders / not yet
- Match **missions** — visible but not interactive (Milestone D).

---

## 5. What's next (proposed order)

> Build order rationale: **Persistence + discovery-state engine first** (Milestone 0), since the
> passport, map, and missions all read/write through it. Then Passport (A) and Map (B), which
> together make a country reach **Completed** (Explored + found-on-map + quiz).

### Milestone 0 — Persistence + discovery-state engine ✅ (prerequisite)
- **AsyncStorage** progress blob: `{ countries: { [code]: { discovered, explored, foundOnMap, quizPassed } }, badges: [], missions: {}, numbers: {} }`.
- Derived state per country: `completed` if explored && foundOnMap && quizPassed; else `explored`; else `discovered`; else `unknown`.
- Actions: `openMatch(id)` → mark home & away **discovered**; `openPassport(code)` → **explored**; `markFoundOnMap(code)`; `markQuizPassed(code)`.
- React context/provider so all screens read live state.

### Milestone A — Country Explorer (passport) ✅
The richest payoff for the country data we already have.
- Routes: `/pass` overview (collection by continent + global progress) + `/pass/[code]` detail. Wire existing "Land entdecken" buttons (Home + match detail) to `/pass/[code]`. Opening a detail marks **explored**.
- Detail: facts grid, geography (neighbors), football section, fun facts, progress checklist, collectible badge.
- **Quiz** (from `quiz.json`): "Quiz starten" → MC flow, **all correct, unlimited retries**, instant feedback; passing sets `quizPassed`.
- Checklist → Completed = read facts (explored) **+** found on map **+** quiz passed.

### Milestone B — World Map (real flat map + pins) ✅
- **Continent-grouped sticker grid** (not a precise geo map). Each country sticker colored by state: Unknown→grey, Discovered→blue, Explored→green, Completed→gold.
- **"Find this country" challenge**: prompt "Wo liegt X?" → Emma picks the right sticker from that continent → sets `foundOnMap`. Doubles as match mission "Land auf der Karte finden".
- Global progress summary (counts + badges).

### Milestone C — Watching Mode ✅
Second-screen live experience from `/spiele/[id]` (CTA currently marked *Bald*).
- Big 1–11 number trackers per team, tap-to-found, progress saved, badge on full set ("Squad Spotter").
- Built as a full-screen route (`/spiele/[id]/watch`).

### Milestone D — Interactive missions ⬜
- Refine **each mission type individually** as introduced (decided). Find-country (→ map challenge) and capital (→ quiz/passport) are covered; goalkeeper / shirt-numbers come with Watching Mode.
- Completion persisted per match; feeds the "Match Master" badge.

### Milestone E — Results update script ⬜
Keep the "no live scores" rule, but stop hand-editing finished results once the tournament starts.
- Add a script that fetches **official finished match results** and updates `schedule.json` only for matches that are over (`status: "finished"`, `score.home`, `score.away`). It must not show or depend on live in-progress scores.
- Source preference: official FIFA match centre / official published match data. If unavailable or unstable, use a clearly documented fallback and keep the source URL in the script.
- Validate once the **first real results are in**: run the script after the first completed match day and manually compare at least the first finished matches against the official site before trusting automated updates.
- Script should print a dry-run summary before writing: changed match IDs, old score/status, new score/status, and source timestamp.
- After updates, run the normal data validation: JSON parse, team-code checks, and app TypeScript check.

---

## 6. Cross-cutting (needed before A–D feel real)

- **Persistence** ✅ — **AsyncStorage** store in `src/state/progress.tsx`.
- **Discovery-state engine** ✅ — implemented in `ProgressProvider`.
- **Badges model** ⬜ — list of badges + unlock rules + where shown. Follow **[badge-design-system.md](./badge-design-system.md)**. Known so far: per-country "Länder-Abzeichen" (Completed), "Squad Spotter" (all 11 numbers), "Match Master" (all match missions).
- **Official data refresh scripts** ⬜ — roster refresh exists; add results refresh before the first match and validate it once real finished scores exist.
- **Fonts** ✅ — **Fredoka** (display: headings, numbers, banners, buttons) + **Nunito** (body), via `@expo-google-fonts`, loaded in `_layout.tsx`, tokens in `theme.ts`. Bundled = identical on iOS/Android.
- **Android pass** ⬜ — verify layouts on Emma's Android (Expo Go), not just iPhone.

---

## 7. Resolved decisions (grilled 2026-06-09)

| # | Topic | Decision |
|---|-------|----------|
| 1 | World map style | **Revised:** real **flat world map** (react-native-svg + d3-geo), countries filled by state, **flag pins** (discovered) / **❓ pins** (undiscovered), scrollable, view-only. "Find the country" mini-game moved into the passport. (Superseded the briefly-built sticker album, which wasn't the intent.) |
| 2 | Persistence | **AsyncStorage** — single local progress blob. |
| 3 | Discovery states | **Discovered** = open a match with the team · **Explored** = open passport page · **Completed** = Explored + found-on-map + quiz passed. States are monotonic. |
| 4 | Mission triggers | Refine **each mission type individually** as introduced. Find-country → map challenge; capital → quiz. Goalkeeper/shirt-numbers later with Watching Mode. |
| 5 | Early-morning kickoffs | Show the real Berlin time with a 🌙 **moon icon** next to it (00:00–06:00). |
| 6 | Match-day hero | **Festive but NOT gold** — gold stays rewards-only. "Heute Spieltag!" badge + livelier treatment + Std/Min countdown. |
| 7 | Teams in match detail | Keep **both** teams, but give each country **double the space** for a richer intro. |
| 8 | Detail navigation | Keep current; must behave **identically** whether opened from Home or the schedule. Revisit modal only if it feels off on device. |
| 9 | Country assets | **No images** for MVP — emoji + flags only. Revisit later. |
| 10 | Quiz | New feature. Data in `quiz.json` (per team code). **Pass = all correct, unlimited retries**, instant feedback. Lives on the passport page. |

## 8. Later / nice-to-have

- Onboarding (name entry, pick favourite team — currently hard-coded "Emma").
- Notifications before Germany matches (Phase 2, needs standalone build).
- Tournament progression beyond group stage (knockout bracket) — `schedule.json` `stage` field is ready.
- **Future game: Flaggen-Memory / Flaggen-Zuordnung nach der Gruppenphase** — show upcoming knockout games as country pairings and let Emma drag/select the correct flags for each match. Reinforces country names, flags, and the idea that a match is country/team vs country/team.
- Sound / haptics on rewards.

## 9. Phase 2 — getting it onto Emma's phone

- `eas.json` build profile for an installable **APK** (internal distribution).
- First EAS build + sideload to Emma's Android.
- EAS Update channel so design/content changes push over-the-air.
