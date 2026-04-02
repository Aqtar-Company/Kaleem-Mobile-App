# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.

### `artifacts/kaleem-mobile` (`@workspace/kaleem-mobile`)

Full Expo/React Native mobile app for **كليم** (Kaleem) — an Islamic mental health counseling platform in Arabic.

**Tech**: Expo Router v6, React Native, TypeScript, full RTL Arabic UI (`I18nManager.forceRTL(true)`)

**Brand Colors** (official from kaleemai.com):
- Light primary: `#007A68` (real teal, not forest green)
- Dark gradient end: `#004D40`
- Dark-mode primary: `#00BFA5`
- Background light: `#F4FAF8`
- Accent gold: `#d4a853`

**Logo Assets** (in `assets/images/`):
- `logo_square.jpg` — used in headers, onboarding first slide, chat header
- `logo_on_green.png` — for teal/green backgrounds
- `logo_on_dark.png` — for dark backgrounds
- `logo_on_light.png` — for light backgrounds

**Tabs** (right → left in RTL):
1. `index.tsx` — كليم AI chat (main/home screen, default tab)
2. `home.tsx` — الرئيسية (services, consultants, wallet card, quick actions)
3. `sessions.tsx` — جلساتي (upcoming/past sessions, rating modal)
4. `wallet.tsx` — المحفظة (balance, packages, transactions)
5. `profile.tsx` — حسابي (user info, settings, wellness)

**Context Providers** (in `context/`):
- `AuthContext` — user auth, login/logout/register
- `NotificationsContext` — notifications list, unread count, markAsRead/markAllAsRead (persisted via AsyncStorage key `kaleem_notif_read`)
- `FavoritesContext` — consultant favorites (AsyncStorage: `kaleem_favorites`)
- `MoodContext` — mood entries (AsyncStorage: `kaleem_moods`)
- `JournalContext` — journal entries (AsyncStorage: `kaleem_journal`)
- `ChatContext` — AI chat messages

**Key Screens** (in `app/`):
- `auth/login`, `auth/register` — auth screens
- `onboarding` — first-run onboarding
- `notifications` — interactive notifications with badge count
- `consultants/index`, `consultants/[id]` — consultants list + detail
- `consultations/index`, `consultations/[id]` — written consultations
- `sessions/report/[id]` — session reports
- `mood/index` — mood tracker
- `journal/index`, `journal/[id]` — journal
- `schedule` — calendar view
- `emergency` — emergency center
- `services/[id]` — service detail

**Real Backend API** — `https://kaleem-api.aqtardesign.com/api`:
- Auth: Laravel Sanctum Bearer token (stored as `kaleem_token` in AsyncStorage)
- Services layer: `services/api.ts` (base client), `services/auth.ts`, `services/consultants.ts`, `services/reservations.ts`, `services/wallet.ts`
- Hooks: `hooks/useConsultants.ts`, `hooks/useReservations.ts`, `hooks/useWallet.ts`, `hooks/useColors.ts`
- AI Chat streaming: `POST /chat/stream` via SSE, handled in `ChatContext.tsx` using `apiStream()`
- Real-time chat (user↔consultant): Pusher key `3f75e75db7691ba5fae7`, cluster `mt1`, channel `private-chat.{userId}`, event `message.sent`
- All authenticated screens gracefully handle unauthenticated state (sessions, wallet, profile)

**Data Layer** (`data/mockData.ts`) — aligned with real MySQL DB schema:
- `CONSULTANTS` — 6 consultants with `degree`, `experience`, `gender`, `videoCallRate`, `voiceCallRate`, `consultationRate` (EGP+USD), `chatEnabled`, `onlineSessionEnabled`, `writtenConsultationEnabled`
- `MOCK_SESSIONS` — Session status: `"scheduled" | "completed" | "active" | "cancelled" | "missed"` (NOT "upcoming"), `callType: "video" | "voice"`, `sessionType: "individual" | "family" | ...`
- `PRICING_PLANS` — 4 plans (free, starter, growth, premium) with `aiMessagesLimit`, `aiExtendedChat`, `freeWritingConsultations`, `walletPermanentBalance`; dual EGP+USD pricing
- `WALLET_PACKAGES` — derived from PRICING_PLANS
- `SESSION_PACKS` — 4 packs with SAR/EGP/USD pricing, `sessionType: "online" | "written" | "both"`
- `AI_PLANS` — 3 AI plans with monthly limits
- `SPECIALIZATIONS` — 10 specialization areas
- `SERVICES` — 4 services (مستقر، نفس راشدة، الصديق الحكيم، يريدا إصلاحاً) with dual pricing

**RTL**: All text inputs have `textAlign: "right"`, chat bubbles flow correctly, tab bar ordered RTL, `direction: "rtl"` on root GestureHandlerRootView.

**AsyncStorage keys**: `kaleem_onboarded`, `kaleem_favorites`, `kaleem_moods`, `kaleem_journal`, `kaleem_notif_read`
