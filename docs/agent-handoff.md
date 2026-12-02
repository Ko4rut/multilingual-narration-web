# Agent handoff

Status: complete for implementation; runtime verification pending.

## Dashboard live API integration

- Dashboard fetches `/api/v1/admin/dashboard` with the selected URL period and server-side access token. All cards and charts consume real API data.
- Removed the dashboard mock and fake change badges. Preserved period selection, chart replay, translations and existing UI primitives.
- Heatmap renders 7 × 24 cells; hourly chart renders all 24 hours. Duration chart shows actual dates and minutes; missing daily points are not fabricated.
- Verification: GitHub source review only; lint, typecheck, build and browser checks require a local checkout with dependencies and a running backend. Run `npm run lint`, `npm run typecheck`, `npm run build`, then test all reporting periods and empty data in the browser.

## Previous handoff (historical)

Historical status: complete.

## Latest completed work: dashboard shadcn/ui migration

- Added official New York Card, Button, Badge, Select and Progress sources in `src/components/ui`, `components.json`, and `src/lib/utils.ts`. Card keeps its existing uppercase filename for Git/Windows compatibility.
- Dashboard uses these primitives; `DashboardPanel` handles translated panel headings, and dashboard interactions are separated into hooks with props in `types.ts`.
- Semantic shadcn colors map to MANS tokens. Existing mock data, SVG/CSS charts, locale and theme preferences remain active.
- Lint and production build (including TypeScript) passed. Updated `tests/smoke.py` passed: keyboard/click period selection, URL persistence and fallback, progress accessibility, light/dark views at 320/390/768/1440px, Vietnamese labels and existing auth/preferences/chart checks. Final panel grid adjustment also passed browser checks.
- Screenshots in ignored `coverage/dashboard-*.png`; desktop dark and mobile light reviewed. `git diff --check` passed.
- Dev server: http://localhost:3000, exec session 69311. No pending implementation work. README documents setup and adding components.

## Completed objective

- Employee login only; public registration route and links removed.
- Login has no preference controls. Fresh visits use English and follow the system color scheme. Explicit preferences chosen inside the application persist across reloads, logout and future visits.
- Auth rendering, hooks, types, constants, server actions and mock data are separated under `src/features/auth`.
- Shared preferences are organized under `src/features/settings`; colors and typography stay in `src/styles/tokens.css`, translations in `src/i18n`.
- `AGENTS.md` requires `docs/skills/mans-frontend/SKILL.md`, including module responsibilities and unfinished-work handoff rules.

## Verification

- `npm run lint`: passed.
- `npm run build`: passed, including TypeScript; no registration route in build output.
- `python -X utf8 tests/smoke.py`: passed before the default-locale change. Its locale-default expectation must use English; it also covers system color changes, removed registration, hidden login controls, persistent overrides on a later visit, login rejection/acceptance, protected routes, logout and tampered sessions.
- Skill `quick_validate.py`: passed.
- `git diff --check`: no whitespace errors.

## Historical runtime and remaining work

- Dev server started at http://localhost:3000 (exec session 44291); verify whether it is still running before starting another.
- No pending tasks for this request. Authentication is intentionally mock and password recovery remains a placeholder.
- Working tree contains pre-existing changes; do not reset them or assume all changes belong to this request.
