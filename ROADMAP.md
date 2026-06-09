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

> Build order rationale: **Persistence + discovery-state engine first** (Milestone 0), since the
> passport, map, and missions all read/write through it. Then Passport (A) and Map (B), which
> together make a country reach **Completed** (Explored + found-on-map + quiz).

### Milestone 0 — Persistence + discovery-state engine ⬜ (prerequisite)
- **AsyncStorage** progress blob: `{ countries: { [code]: { discovered, explored, foundOnMap, quizPassed } }, badges: [], missions: {}, numbers: {} }`.
- Derived state per country: `completed` if explored && foundOnMap && quizPassed; else `explored`; else `discovered`; else `unknown`.
- Actions: `openMatch(id)` → mark home & away **discovered**; `openPassport(code)` → **explored**; `markFoundOnMap(code)`; `markQuizPassed(code)`.
- React context/provider so all screens read live state.

### Milestone A — Country Explorer (passport) ⬜
The richest payoff for the country data we already have.
- Routes: `/pass` overview (collection by continent + global progress) + `/pass/[code]` detail. Wire existing "Land entdecken" buttons (Home + match detail) to `/pass/[code]`. Opening a detail marks **explored**.
- Detail: facts grid, geography (neighbors), football section, fun facts, progress checklist, collectible badge.
- **Quiz** (from `quiz.json`): "Quiz starten" → MC flow, **all correct, unlimited retries**, instant feedback; passing sets `quizPassed`.
- Checklist → Completed = read facts (explored) **+** found on map **+** quiz passed.

### Milestone B — World Map (stylised collection album) ⬜
- **Continent-grouped sticker grid** (not a precise geo map). Each country sticker colored by state: Unknown→grey, Discovered→blue, Explored→green, Completed→gold.
- **"Find this country" challenge**: prompt "Wo liegt X?" → Emma picks the right sticker from that continent → sets `foundOnMap`. Doubles as match mission "Land auf der Karte finden".
- Global progress summary (counts + badges).

### Milestone C — Watching Mode ⬜
Second-screen live experience from `/spiele/[id]` (CTA currently marked *Bald*).
- Big 1–11 number trackers per team, tap-to-found, progress saved, badge on full set ("Squad Spotter").
- 🔶 Decide: full-screen route (`/spiele/[id]/watch`) vs modal.

### Milestone D — Interactive missions ⬜
- Refine **each mission type individually** as introduced (decided). Find-country (→ map challenge) and capital (→ quiz/passport) are covered; goalkeeper / shirt-numbers come with Watching Mode.
- Completion persisted per match; feeds the "Match Master" badge.

---

## 6. Cross-cutting (needed before A–D feel real)

- **Persistence** ✅ decided — **AsyncStorage** (see Milestone 0 for shape). ⬜ to implement.
- **Discovery-state engine** ✅ decided — rules locked (see Milestone 0). ⬜ to implement.
- **Badges model** ⬜ — list of badges + unlock rules + where shown. Known so far: per-country "Länder-Abzeichen" (Completed), "Squad Spotter" (all 11 numbers), "Match Master" (all match missions).
- **Fonts** ⬜ — currently system font. Add rounded playful font (Baloo 2 / Nunito via `@expo-google-fonts`) to match the mockups. Low effort, high impact.
- **Android pass** ⬜ — verify layouts on Emma's Android (Expo Go), not just iPhone.

---

## 7. Resolved decisions (grilled 2026-06-09)

| # | Topic | Decision |
|---|-------|----------|
| 1 | World map style | **Stylised collection album** by continent (sticker grid), not a precise geo map. "Find this country" = pick the right sticker from its continent. |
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
- Real schedule/score source instead of hand-maintained JSON.
- Sound / haptics on rewards.

## 9. Phase 2 — getting it onto Emma's phone

- `eas.json` build profile for an installable **APK** (internal distribution).
- First EAS build + sideload to Emma's Android.
- EAS Update channel so design/content changes push over-the-air.
