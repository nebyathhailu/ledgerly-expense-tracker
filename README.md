# Ledgerly

A premium, installable expense-tracking PWA. Next.js 16 (App Router) + TypeScript + Supabase (Postgres, Auth, Row Level Security) + Tailwind v4, styled like a private bank rather than a spreadsheet.

---

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [About the typeface](#about-the-typeface)
- [Getting started](#getting-started)
  - [1. Install dependencies](#1-install-dependencies)
  - [2. Create a Supabase project](#2-create-a-supabase-project)
  - [3. Run the database migration](#3-run-the-database-migration)
  - [4. Configure environment variables](#4-configure-environment-variables)
  - [5. Configure auth email redirects](#5-configure-auth-email-redirects)
  - [6. Run it](#6-run-it)
- [Deploying to Vercel](#deploying-to-vercel)
- [Project structure](#project-structure)
- [Theming](#theming)
- [PWA / offline support](#pwa--offline-support)
- [Security notes](#security-notes)
- [Known limitations / next steps](#known-limitations--next-steps)

---

## Features

- **Auth** — email/password sign up, log in, log out, persistent sessions, protected dashboard (Supabase Auth + `@supabase/ssr`)
- **Dashboard** — income/expenses/balance, savings rate, spending %, source & category counts, recent transactions, monthly summary, budget progress, month picker
- **Income & expenses** — full CRUD, search, filter (source/category/payment method), sort, notes
- **Reports** — income vs. expenses trend, category breakdown, top categories, income sources, spending trend, balance trend, month-over-month comparison
- **Settings** — 4 themes, currency (17 currencies), monthly budget + alerts, profile, password change, JSON/CSV export, JSON import, account deletion
- **PWA** — installable, offline app-shell caching, install prompt
- **Polish** — page transitions, loading skeletons, empty states, toasts, confirm dialogs, full keyboard support

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, Server Actions) |
| Language | TypeScript |
| Database & Auth | Supabase (Postgres + Row Level Security, Supabase Auth) |
| Styling | Tailwind CSS v4 (CSS-variable theme tokens) |
| Forms & validation | react-hook-form + Zod |
| Charts | Recharts |
| Animation | Motion (Framer Motion's successor) |
| Icons | lucide-react |
| Toasts | Sonner |

## About the typeface

The spec calls for **Brethen**, a paid display serif sold on Creative Market / MyFonts / Envato — it isn't a font I can legally download, bundle, or redistribute in generated code. In its place, the app ships **Fraunces** (Google Fonts, open source, free for commercial use), which shares the same "elegant, editorial serif" character.

To switch to the real Brethen once you own a license:

1. Buy a license and get the `.woff2` files.
2. Drop them in `public/fonts/`.
3. In `src/app/layout.tsx`, replace the `next/font/google` Fraunces import with a [`next/font/local`](https://nextjs.org/docs/app/api-reference/components/font#localfont) call pointing at your files, keeping the same `variable: "--font-fraunces"` name — nothing else in the app needs to change, since every heading references the `--font-display` token, not the font by name.

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Supabase project

Create a free project at [supabase.com](https://supabase.com/dashboard). Once it's ready, open **Project Settings → API Keys** and keep that tab open for step 4.

### 3. Run the database migration

Open the **SQL Editor** in your Supabase project, paste in the contents of [`supabase/migrations/0001_init.sql`](./supabase/migrations/0001_init.sql), and run it. This creates:

- `profiles`, `income`, `expenses` tables
- Row Level Security policies (every table is scoped to `auth.uid()`, so users can only ever see their own rows)
- A trigger that creates a `profiles` row automatically when someone signs up

### 4. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from Project Settings → API Keys (see comments in the file for older projects that show "anon"/"service_role" instead of "publishable"/"secret"). `SUPABASE_SECRET_KEY` is optional — it's only used by the "Delete account" button in Settings.

### 5. Configure auth email redirects

In **Authentication → URL Configuration**, set:

- **Site URL**: `http://localhost:3000` for local dev (your production URL once deployed)
- **Redirect URLs**: add `http://localhost:3000/auth/confirm` (and your production equivalent)

Supabase's default email templates already link to `/auth/confirm`, which this project implements at `src/app/auth/confirm/route.ts`. If you've customized your email templates, make sure the confirmation link points to `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type={{ .Type }}&next=/dashboard`.

By default, Supabase requires email confirmation before a session is issued — new users land on a "check your inbox" screen. You can turn this off in **Authentication → Sign In / Providers → Email** if you'd rather sign-up log straight in.

### 6. Run it

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Deploying to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In [Vercel](https://vercel.com/new), import the repo (framework preset auto-detects as Next.js).
3. Add the same three environment variables from `.env.local` in **Project Settings → Environment Variables**.
4. Deploy.
5. Back in Supabase, add your production domain to **Authentication → URL Configuration** (Site URL + `https://your-app.vercel.app/auth/confirm` as a redirect URL).

No other configuration is needed — there's no separate backend to deploy, since Supabase hosts the database and auth.

## Project structure

```
src/
  app/
    (auth)/            login, signup, check-email — centered auth layout
    (dashboard)/        dashboard, income, expenses, reports, settings — protected shell
    auth/confirm/        route handler for email confirmation links
    layout.tsx, page.tsx (landing), manifest.ts, robots.ts, sitemap.ts
  components/
    ui/                  Button, Card, Modal, Input, Select, Toast helpers, etc.
    layout/              Sidebar, Topbar, MobileNav, page transitions
    dashboard/ income/ expenses/ reports/ settings/ landing/ auth/ pwa/
  contexts/               theme, settings (profile), PWA install-prompt
  hooks/                  generic optimistic CRUD hook for Supabase tables
  lib/
    supabase/             browser/server/proxy clients + admin (service-role) client
    actions/              Server Actions (auth, account)
    calculations.ts       pure functions: totals, breakdowns, trends, budget math
    constants.ts           categories, payment methods, currencies, theme registry
    validations.ts         Zod schemas
supabase/migrations/       SQL schema + RLS policies
public/                    manifest icons, service worker
```

Route protection is defense-in-depth: `src/proxy.ts` refreshes the Supabase session cookie on every request (Next.js 16 renamed `middleware.ts` to `proxy.ts` — see the [migration notes](https://nextjs.org/docs/app/api-reference/file-conventions/proxy#migration-to-proxy)), the `(dashboard)` layout independently re-checks `auth.getUser()` before rendering anything, and RLS enforces the same rule at the database layer regardless of what the app does.

## Theming

Every color is a CSS custom property, defined per theme under `[data-theme="..."]` in `src/app/globals.css`, then mapped once into Tailwind's token system via `@theme inline` — so `bg-surface`, `text-secondary`, `border-border`, etc. all "just work" and re-theme instantly when `data-theme` changes on `<html>` (see `src/contexts/theme-context.tsx`). No rebuild, no class-swapping, no flash on load (the active theme is read from a cookie server-side in the root layout).

To add a 5th theme:

1. Add a new `[data-theme="your-theme-id"] { --bg: ...; --accent: ...; ... }` block in `globals.css`, copying the variable list from an existing theme.
2. Add an entry to the `THEMES` array in `src/lib/constants.ts` (id, name, description, 4-color swatch for the settings picker).

That's it — every component already reads from the shared token set.

## PWA / offline support

- `src/app/manifest.ts` — installable manifest (Next.js's native file convention)
- `public/sw.js` — a small hand-written service worker (network-first for pages with a cache fallback, cache-first for hashed static assets, plus an `/offline` fallback page)
- `src/contexts/pwa-context.tsx` — registers the service worker and exposes the native install prompt to the UI (Sidebar shows an "Install app" button when the browser allows it)

This gives you "opens instead of erroring" offline support for pages you've already visited. It intentionally does **not** queue writes made while offline (adding an expense with no connection) — that needs IndexedDB + Background Sync, which is a reasonable next step but out of scope here. Supabase calls are same-origin-excluded from the service worker, so they're never accidentally cached.

## Security notes

- Every table has Row Level Security scoped to `auth.uid()` — this is the real enforcement boundary, not the app code.
- The Supabase **secret** key (`SUPABASE_SECRET_KEY`) is only read in `src/lib/supabase/admin.ts`, which is server-only code, used exclusively by the account-deletion Server Action, and the target user id always comes from the caller's own verified session — never from client input.
- Passwords are handled entirely by Supabase Auth; this app never sees or stores them.

## Known limitations / next steps

Being upfront about what a from-scratch build like this doesn't cover yet:

- No offline write queue (see above).
- No CSV *import* (JSON import only) — CSV export is provided for opening in Excel/Sheets.
- No email-change flow (Settings shows email as read-only) — Supabase supports it, it's just not wired up.
- No automated tests included.
- Currency conversion isn't implemented — switching currency in Settings changes the display symbol/formatting only; it doesn't convert existing amounts.
