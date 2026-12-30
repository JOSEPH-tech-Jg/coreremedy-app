# COREREMEDY

### We find the root. We plant the remedy.

**The complete COREREMEDY program** — a full stack web application and member platform for solving the seven most important daily human problems at their root causes, rather than treating their symptoms.

This repository contains everything needed to run the entire program: a marketing site, a member platform ("One Hub, Seven Roots"), and the FastAPI backend that powers both. It is built from the organization blueprint in `coreremedy_organization_blueprint.md`.

---

## Table of Contents

1. [What COREREMEDY Is](#what-coreremedy-is)
2. [The Seven Core Human Problems](#the-seven-core-human-problems)
3. [The Mission](#the-mission)
4. [Vision, Mission & Values](#vision-mission--values)
5. [The "One Hub, Seven Roots" Model](#the-one-hub-seven-roots-model)
6. [The Trust Layer](#the-trust-layer)
7. [Technology Stack](#technology-stack)
8. [Repository Structure](#repository-structure)
9. [Getting Started](#getting-started)
10. [Run the Static Marketing Site](#run-the-static-marketing-site)
11. [Run the Full Stack App (Recommended)](#run-the-full-stack-app-recommended)
12. [The Member Product](#the-member-product)
13. [Authentication & Security](#authentication--security)
14. [Database Schema](#database-schema)
15. [Full API Reference](#full-api-reference)
16. [Configuration](#configuration)
17. [Business Model](#business-model)
18. [Design System](#design-system)
19. [Production Build & Deployment](#production-build--deployment)
20. [Testing & Verification](#testing--verification)
21. [Known Notes & Fixes](#known-notes--fixes)
22. [Roadmap](#roadmap)

---

## What COREREMEDY Is

COREREMEDY is an integrated personal resilience platform that solves the seven most important daily human problems — health, money, truth, connection, time, skills, and safety — through **one trusted hub**, by treating root causes instead of symptoms.

The core insight:

> These seven problems are not independent. They are the roots of a single tree. Financial instability creates health insecurity. Information overload creates decision fatigue. Isolation creates mental health decline. An organization that solves the *root* problems collapses the whole tree.

---

## The Seven Core Human Problems

| # | Problem | Root module | One-line promise |
|---|---------|-------------|------------------|
| 1 | **Health Insecurity** | Health | Trusted health help in plain language |
| 2 | **Financial Instability** | Finance | Money tools built for irregular income |
| 3 | **Information Overload** | Truth | Know what's real in a noisy world |
| 4 | **Isolation & Loneliness** | Link | Connection and support that never makes you feel alone |
| 5 | **Time Scarcity** | Time | Get your hours back |
| 6 | **Skill & Opportunity Gaps** | Skill | A clear path to opportunity |
| 7 | **Safety & Trust Fragmentation** | Safety | Protection from scams, bad deals, and broken trust |

**Why root causes?** Treating symptoms is how we end up with seven apps for seven problems. Treating roots means one plan that recognizes, for example, that money stress is a health problem, and isolation is a financial problem. Solve the roots, and the whole tree changes.

---

## The Mission

> **Vision:** A world where no person's life is derailed by a problem that could have been solved at its core.

> **Mission:** To identify the seven most important daily human problems and deliver integrated, accessible, evidence-based solutions — from health to finance to opportunity — through one trusted platform.

---

## Vision, Mission & Values

| Value | Meaning | Operational behavior |
|---|---|---|
| Root-First | Solve causes, not symptoms | Every product maps to a root-cause analysis |
| Evidence-Based | Decisions driven by data and research | All interventions have measurable KPIs |
| Radical Accessibility | Reach the most excluded first | Design for the lowest-tech user, not the highest |
| Trust Above All | Integrity is the product | Transparent pricing, honest claims, accountable governance |
| Human Dignity | Users are partners, not customers | Co-design with the communities served |
| Sustainability | Solutions outlast funding | A revenue model built into every service |
| Speed to Impact | Move from insight to action fast | 90-day sprint cycles |

---

## The "One Hub, Seven Roots" Model

COREREMEDY is **not** seven apps. It is ONE platform with seven integrated Root Modules, sharing a single identity, data spine, and trust layer.

```
┌─────────────────────────────────────────────────┐
│                 COREREMEDY HUB                  │
│  One login. One identity. One trust layer.     │
├─────────┬─────────┬─────────┬─────────┬─────────┤
│ HEALTH  │ FINANCE │ TRUTH   │ LINK    │ TIME    │
│ Root    │ Root    │ Root    │ Root    │ Root    │
├─────────┼─────────┼─────────┼─────────┼─────────┤
│ SKILLS  │ SAFETY  │         │         │         │
│ Root    │ Root    │         │         │         │
└─────────┴─────────┴─────────┴─────────┴─────────┘
        Shared data spine & recommendation engine
```

### What each Root module does in this build

| Root | Website page | Member tool | What it lets a member do |
|---|---|---|---|
| Health | `/roots/health` | `/member/health` | Honest symptom triage (never a diagnosis) |
| Finance | `/roots/finance` | `/member/finance` | Create savings goals, record deposits |
| Truth | `/roots/truth` | `/member/truth` | Fact-check a claim, see verdict history |
| Link | `/roots/link` | `/member/link` | Join / leave moderated peer circles |
| Time | `/roots/time` | `/member/time` | Focus timer + weekly minutes tracking |
| Skill | `/roots/skill` | `/member/skill` | Track skills with progress updates |
| Safety | `/roots/safety` | `/member/safety` | Scam & fraud alert feed |

---

## The Trust Layer

Trust is the product. Every module enforces it:

| Trust Component | Implementation |
|---|---|
| Identity Verification | Progressive verification (email → phone → ID → biometric) |
| Content Curation | Every piece of advice cites a source, dated and reviewed |
| Community Moderation | Human + AI moderation with a clear appeals process |
| Transparent Pricing | No hidden fees, no dark patterns, prices in plain language |
| Data Sovereignty | User owns their data; export and delete anytime |
| Third-Party Audits | Independent annual audit of claims and data practices |
| Accountability | Public impact report every year, including failures |

---

## Technology Stack

| Layer | Technology | Why |
|---|---|---|
| Frontend Framework | **Next.js 16** (React 19, App Router) | SEO, performance, server components, static generation |
| Styling | **Tailwind CSS v4** | Rapid, consistent design system (CSS-first config) |
| Backend | **FastAPI** (Python 3.13) | Fast, type-safe, async, auto-generated docs |
| ORM / Database | **SQLAlchemy 2.0** + **SQLite** (dev) / **PostgreSQL** (prod) | Reliable, relational, portable via `DATABASE_URL` |
| Auth | **JWT** (PyJWT) + **bcrypt** | Secure, standards-based identity |
| Validation | **Pydantic v2** + pydantic-settings | Typed request/response + env config |
| Fonts | **Google Fonts** via `next/font` | Montserrat, Source Sans 3, IBM Plex Mono |
| API Docs | Auto-generated at `/docs` | Swagger UI for every endpoint |
| Hosting (target) | Vercel (frontend) + Railway/Fly (API) | Edge delivery, simple deploys |

---

## Repository Structure

```
coreremedy-app/
├── README.md                      ← this file
├── .gitignore
│
├── frontend/                      Next.js 16 + React 19 + Tailwind v4
│   ├── src/
│   │   ├── app/                   App Router routes
│   │   │   ├── layout.tsx         Root layout (fonts, Header, Footer, auth, i18n, consent, SW)
│   │   │   ├── globals.css        Tailwind v4 design system (@theme tokens)
│   │   │   ├── manifest.ts        PWA web app manifest
│   │   │   ├── page.tsx           Home
│   │   │   ├── mission/           Our Mission
│   │   │   ├── roots/             What We Solve (overview)
│   │   │   ├── roots/[slug]/      7 root pages (static generated)
│   │   │   ├── how-it-works/      Platform tour + trust layer + membership
│   │   │   ├── evidence/          Evidence & impact
│   │   │   ├── community/         Member stories + governance
│   │   │   ├── partners/          B2B partner page + application form
│   │   │   ├── premium/           Premium membership (funds free core value)
│   │   │   ├── privacy/           Privacy policy
│   │   │   ├── terms/             Terms of service
│   │   │   ├── careers/           Jobs
│   │   │   ├── get-started/       Register page (create free account)
│   │   │   ├── contact/           Contact form (posts to API)
│   │   │   ├── faq/               FAQ accordion
│   │   │   ├── blog/              Blog / resources
│   │   │   └── member/            ★ THE PRODUCT (protected member hub)
│   │   │       ├── layout.tsx     Member shell: sidebar nav, auth guard
│   │   │       ├── page.tsx       Dashboard (resilience index + scores)
│   │   │       ├── assessment/    Resilience check (7 questions)
│   │   │       ├── finance/       Savings goal tool
│   │   │       ├── health/        Symptom triage tool
│   │   │       ├── time/          Focus timer tool
│   │   │       ├── skill/         Skill tracker tool
│   │   │       ├── truth/         Fact-check tool
│   │   │       ├── link/          Peer circle tool
│   │   │       ├── safety/        Scam alert feed
│   │   │       ├── settings/      Export / delete your data
│   │   │       ├── verify/        Email verification landing
│   │   │       ├── reset-password/  Password reset (token or request)
│   │   │       ├── login/           Member sign in
│   │   │       ├── verify/          Email verification code entry
│   │   │       └── register/        Create account
│   │   ├── components/            Header, Footer, RootCard, CTA, PageHero,
│   │   │                          FaqAccordion, RegisterForm, ContactPage,
│   │   │                          ConsentBanner, SkipLink, LanguageToggle,
│   │   │                          ServiceWorkerRegister, PartnerApplyForm
│   │   └── lib/
│   │       ├── roots.ts           Data for the 7 root modules
│   │       ├── auth.tsx           Auth context (JWT + user + api helper)
│   │       ├── i18n.tsx           English / Kiswahili locale context
│   │       └── useApiFetch.ts     Data-fetching hook (lint-safe)
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.ts
│   ├── postcss.config.mjs
│   ├── eslint.config.mjs
│   ├── public/
│   │   ├── icon.svg / icon-192.png / icon-512.png   PWA icons
│   │   └── sw.js                 Offline-first service worker
│   └── .env.local                 NEXT_PUBLIC_API_URL
│
└── backend/                       FastAPI + SQLAlchemy
    ├── requirements.txt
    ├── .env.example
    ├── tests/                     pytest suite (18 tests)
    └── app/
        ├── main.py                App factory, CORS, security headers, router wiring, seeding
        ├── ratelimit.py           Shared slowapi Limiter
        ├── config.py              pydantic-settings (env config)
        ├── database.py            Engine, session, Base
        ├── models.py              All tables (see schema below)
        ├── schemas.py             Pydantic request/response models
        ├── security.py            bcrypt hashing, JWT, verification/reset tokens, current-user dependency
        ├── mailer.py              Email sending (logs to console in dev)
        ├── seed.py                Peer circles + scam alerts (first startup)
        └── routers/
            ├── auth.py            register / login / me / verify-code / reset
            ├── waitlist.py        marketing list capture (no longer used for signup)
            ├── contact.py         contact messages (rate limited)
            ├── health.py          GET health + POST symptom check
            ├── assessment.py      resilience check scoring + recommendations
            ├── dashboard.py       aggregated member dashboard
            ├── finance.py         savings goals + deposits
            ├── time.py            focus sessions + weekly total
            ├── skill.py           skill goals + progress
            ├── truth.py           fact-check + history (sources + limits)
            ├── link.py            peer circles + membership
            ├── safety.py          scam alerts
            ├── data.py            account export + permanent deletion
            ├── feedback.py        member feedback
            └── partners.py        partner applications
```

**A companion static site** also exists at `../coreremedy-website/` (plain HTML/CSS/JS generated by `generate_website.py`). The full stack app above is the recommended, interactive version of the same program.

---

## Getting Started

### Prerequisites

- **Node.js** v20+ (built with v25.8.0) and **npm** (10.9.8)
- **Python** 3.10+ (built with 3.13.12)
- Internet access (for `npm install`, `pip install`, and Google Fonts)

### Quick start (two terminals)

**Terminal 1 — backend**

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Terminal 2 — frontend**

```bash
cd frontend
npm install
npm run dev
```

Then open **http://localhost:3000**.

- Marketing site → http://localhost:3000
- Member sign in → http://localhost:3000/member/login
- Create account → http://localhost:3000/member/register
- API interactive docs → http://localhost:8000/docs

---

## Run the Static Marketing Site

A fully static, deploy-anywhere version of the marketing site is generated by a Python script and lives in `../coreremedy-website/`. Regenerating the site is a single command — all HTML, CSS, JS, and SVG imagery is produced from one source:

```bash
python generate_website.py          # regenerates 20 HTML pages + assets (CSS, JS, SVG art)
cd coreremedy-website
python -m http.server 8000          # preview at http://localhost:8000
```

Then open **http://localhost:8000** in your browser.

> **Why it may not work:** `http.server` only serves files from the current folder, so you must `cd` into `coreremedy-website/` first. If you run it from the wrong directory you'll get a directory listing or 404s. Keep the terminal window open while testing.
>
> **Run it in the background (Windows PowerShell)** so the terminal stays free:
>
> ```powershell
> Start-Process python -ArgumentList "-m", "http.server", "8000" -WorkingDirectory "C:\Users\josep\OneDrive\Desktop\medical\coreremedy-website" -WindowStyle Hidden
> ```
>
> Verify it's up with:
>
> ```powershell
> (Invoke-WebRequest -Uri "http://localhost:8000/index.html" -UseBasicParsing).StatusCode   # → 200
> ```

The site uses a cinematic, interactive design system with zero runtime dependencies:

- **Illustrated SVG imagery** generated in-code: a hero tree-with-roots illustration, a community illustration, a how-it-works journey, the seven root icons, and 8 initial-monogram staff portraits.
- **Official logo** in the header (icon + wordmark lockup), footer (icon), and as favicon — auto-optimized transparent PNGs in `assets/logo/web/` with retina @2x variants (header logo ≈23 KB).
- **Motion design** via vanilla JS: scroll-reveal animations, animated stat counters, parallax hero, 3D tilt cards, and a floating particle background in the dark band — all disabled under `prefers-reduced-motion`.
- **Glass sticky header**, gradient brand surfaces, and a redesigned `assets/css/style.css` (≈20 KB).
- **20 pages** including a new **Our Team** page (`team.html`) with the 8 founding members and a "Our Commitment" story block; nav and footer link to it.

This version has no backend — forms use placeholder behavior. Use the full stack app for the interactive member product.

---

## Run the Full Stack App (Recommended)

The full stack app is the complete program. Follow [Getting Started](#getting-started). On first backend start, the database is created and seeded automatically:

- **6 peer circles** (First-time savers, Gig workers united, Caregivers supporting caregivers, Young founders, Small-shop owners, Calm minds circle)
- **4 scam alerts** (fake loan agents, copycat delivery apps, advance-fee jobs, grandparent emergency texts)

**The first-time user journey:**

1. Visit `/member/register`, create an account (password ≥ 8 chars) → you receive a JWT, stored in the browser.
2. Land on the dashboard at `/member` — it shows your resilience index placeholder and your seven roots.
3. Take the **Resilience check** at `/member/assessment` (7 questions, one per root).
4. Your **resilience index (0–100)** and per-root scores are computed and saved; your account becomes a full member.
5. Use any of the seven root tools. The dashboard aggregates your activity (savings total, weekly focus minutes, skills in progress).

### Try it instantly with the demo account

The backend seeds a ready-made demo account with realistic sample data on first start, so you can test every tool in one click without creating your own account:

- **Demo credentials:** `demo@coreremedy.org` / `demo12345`
- **Sign-in paths:**
  - The **Try the Demo** page (`/demo`) — a guided, 2-minute tour of every tool with a one-click "Open the demo account" button.
  - The **login page** (`/member/login`) — a one-click "Try the demo account" button.
  - Or sign in manually with the credentials above.

The demo account is pre-seeded with: a completed resilience check (index 62.9), 2 savings goals ($470 saved), 3 focus sessions (100 minutes this week), 2 skills in progress, 2 fact-check history entries, and a peer-circle membership — so the dashboard and every tool show real, working data on login.

Demo data is created in `backend/app/seed.py::seed_demo` and is additive (never overwrites an existing account).

---

## The Member Product

### Dashboard (`/member`)

- Welcome header with member name
- **Resilience index** card (0–100) from your latest assessment
- Per-root score cards linking to each tool
- Activity summary: money saved, minutes focused this week, skills in progress

### Resilience check (`/member/assessment`)

Seven honest questions, one per root, answered 1–5 (Strongly disagree → Strongly agree). Each answer maps directly to a root score on a 0–100 scale. The **resilience index** is the average. Scoring is transparent — no hidden weighting.

### Root tools

| Tool | Works on | Notes |
|---|---|---|
| Finance savings goals | Create a goal with target + monthly deposit; "Record a deposit" adds one monthly deposit; progress bar | Micro-savings for irregular income |
| Health symptom triage | Describe symptoms → `urgent` / `soon` / `selfcare` / `unknown` guidance | **Never a diagnosis**; emergency keywords always surface first |
| Time focus timer | 15 / 25 / 50-minute presets, live countdown, session labels | Logs sessions; weekly total on dashboard |
| Skill tracker | Add a skill; bump progress ±10% | Progress clamped 0–100 |
| Truth fact-check | Paste a claim → verdict + confidence + history | Keyword-driven demo; always shows its limits |
| Link peer circles | Browse / join / leave seeded circles | Capacity-limited; duplicate-join guarded |
| Safety scam alerts | Live feed of seeded alerts | Severity-tagged (high / medium) |

---

## Authentication & Security

- Passwords are hashed with **bcrypt** (never stored in plain text).
- Sessions use **JWT** (HS256, signed with `JWT_SECRET`), expiry via `ACCESS_TOKEN_EXPIRE_MINUTES`.
- The token is sent as a `Bearer` token in the `Authorization` header.
- On the frontend, the token lives in `localStorage`; the `AuthProvider` (in `src/lib/auth.tsx`) restores the session on load and validates it against `/api/v1/auth/me`.
- All member endpoints require a valid token via the `get_current_user` dependency.
- CORS is restricted to the configured frontend origins.
- **Password breach check:** on registration the password is checked against the HaveIBeenPwned
  database using k-anonymity (only the first 5 chars of the SHA-1 hash leave the server; nothing
  password-identifying is ever sent). Off by default in tests via `ENFORCE_PASSWORD_BREACH=false`;
  strongly recommended in production.
- **Two-factor authentication (TOTP):** dependency-free RFC 6238 implementation (`app/totp.py`),
  compatible with Google Authenticator/Authy. Setup, enable, and disable endpoints under
  `/api/v1/auth/totp/*`, with UI on the member Settings page. Backend stores the base32 secret and a
  verified toggle; 6-digit codes validated within a ±1 step window.
- **Production checklist:** change `JWT_SECRET`, use HTTPS, use PostgreSQL, set `ENVIRONMENT=production`
  (locks the JWT to a strong secret), configure a real email provider, set `SENTRY_DSN`, never commit
  `.env`/`.env.local` (they are gitignored).

---

## Database Schema

Tables created automatically by SQLAlchemy (`Base.metadata.create_all`):

| Table | Key columns | Purpose |
|---|---|---|
| `users` | id, email (unique), full_name, hashed_password, is_active, is_member, email_verified, verification_code_hash, verification_code_expires, totp_secret, totp_enabled, role, created_at | Member accounts |
| `waitlist` | id, name, email (unique), source, created_at | Marketing list (retired from signup) |
| `contact_messages` | id, name, email, subject, message, replied, created_at | Contact form |
| `assessments` | id, user_id (FK), scores (JSON), answers (JSON), resilience_index, resilience_brs, resilience_band, created_at | Resilience check results (BRS) |
| `savings_goals` | id, user_id (FK), name, target_amount, current_amount, monthly_target, created_at | Finance tool |
| `focus_sessions` | id, user_id (FK), minutes, label, completed_at | Time tool |
| `skill_goals` | id, user_id (FK), skill, progress, target | Skill tool |
| `fact_checks` | id, user_id (FK), claim, verdict, confidence, created_at | Truth tool |
| `peer_circles` | id, name, description, category, capacity | Link tool (seeded) |
| `circle_memberships` | id, user_id (FK), circle_id (FK), created_at | Who joined which circle |
| `scam_alerts` | id, title, description, severity, published_at | Safety tool (seeded) |
| `partner_applications` | id, organization, contact_name, email, phone, org_type, interest, status, created_at | Partner pipeline |
| `member_feedback` | id, user_id (FK), category, rating, message, created_at | Member feedback |
| `community_posts` | id, user_id (FK), circle_id (FK), author_name (pseudonym), body, status, created_at | Anonymous member posts |
| `post_reports` | id, post_id (FK), user_id (FK), reason, detail, created_at | Community moderation queue |
| `crisis_contacts` | id, country, name, phone, url | Crisis helplines (seeded) |
| `provider_directory` | id, name, kind, specialty, region, website, about, verification, verified | Verified provider listings |
| `erasure_requests` | id, user_id (FK), status, requested_at, processed_at | GDPR erasure workflow |

---

## Full API Reference

Base URL: `http://localhost:8000`. Interactive docs: `/docs`.

### Public

| Method | Path | Body | Purpose |
|---|---|---|---|
| GET | `/api/v1/health` | — | Health check |
| POST | `/api/v1/waitlist` | `{name, email}` | Join waitlist (409 on duplicate) |
| POST | `/api/v1/contact` | `{name, email, subject, message}` | Send a message |

### Auth (public)

| Method | Path | Body | Purpose |
|---|---|---|---|
| POST | `/api/v1/auth/register` | `{email, password, full_name}` | Create account → JWT (+ sends 6-digit verification code) |
| POST | `/api/v1/auth/login` | form `username` / `password` | Login → JWT |
| GET | `/api/v1/auth/me` | Bearer token | Current user |
| POST | `/api/v1/auth/verify-code` | `{email, code}` | Verify email with 6-digit code (valid 15 min) |
| POST | `/api/v1/auth/resend-verification` | `{email}` | Re-send a fresh verification code |
| POST | `/api/v1/auth/verify-email` | `{token}` | Verify email via legacy link (kept for compatibility) |
| POST | `/api/v1/auth/request-reset` | `{email}` | Send password reset link (no user enumeration) |
| POST | `/api/v1/auth/reset-password` | `{token, new_password}` | Set a new password |
| POST | `/api/v1/auth/totp/setup` | Bearer token | Generate + persist a TOTP secret (returns `{secret, uri}`) |
| POST | `/api/v1/auth/totp/enable` | `{code}` + Bearer token | Verify a code and turn 2FA on |
| POST | `/api/v1/auth/totp/disable` | `{code}` + Bearer token | Verify a code and turn 2FA off |

Rate limiting (via `slowapi`): `register` 10/hour, `login` 10/minute, `resend-verification` & `request-reset` 3/hour per IP.

> **Verification flow:** On register, the API emails a **6-digit code** (valid 15 minutes). In
> development the code is printed to the backend console. New members cannot enter the member hub
> until the code is verified — unverified users are shown a "check your email" screen.

### Member (requires `Authorization: Bearer <token>`)

| Method | Path | Body | Purpose |
|---|---|---|---|
| POST | `/api/v1/assessment/` | `{answers: {health: 1-5, finance: 1-5, …}}` | Submit resilience check (+ per-root recommendations) |
| GET | `/api/v1/assessment/latest` | — | Latest scores |
| GET | `/api/v1/dashboard/` | — | Aggregated member dashboard |
| GET | `/api/v1/finance/goals` | — | List savings goals |
| POST | `/api/v1/finance/goals` | `{name, target_amount, current_amount, monthly_target}` | Create goal |
| POST | `/api/v1/finance/goals/{id}/deposit` | — | Record one monthly deposit |
| DELETE | `/api/v1/finance/goals/{id}` | — | Delete a goal |
| POST | `/api/v1/health/check` | `{symptoms}` | Symptom triage (level + matched terms + sources) |
| GET | `/api/v1/time/sessions` | — | Recent focus sessions |
| POST | `/api/v1/time/sessions` | `{minutes, label}` | Log a focus session |
| GET | `/api/v1/time/weekly-total` | — | Focus minutes this week |
| GET | `/api/v1/skill/goals` | — | List skill goals |
| POST | `/api/v1/skill/goals` | `{skill}` | Add a skill |
| PATCH | `/api/v1/skill/goals/{id}` | `{progress}` | Update progress (0–100) |
| POST | `/api/v1/truth/fact-check` | `{claim}` | Fact-check a claim (sources + limits always included) |
| GET | `/api/v1/truth/fact-checks` | — | Recent checks |
| GET | `/api/v1/link/circles` | — | List circles |
| GET | `/api/v1/link/my-circles` | — | Circles I joined |
| POST | `/api/v1/link/circles/join` | `{circle_id}` | Join a circle (409 if full) |
| POST | `/api/v1/link/circles/{id}/leave` | — | Leave a circle |
| GET | `/api/v1/safety/alerts` | — | Scam alert feed |
| GET | `/api/v1/community/posts` | — | Anonymous community feed |
| POST | `/api/v1/community/posts` | `{body, circle_id?}` | Create a post (pseudonymous; crisis-keyword posts auto-flagged) |
| POST | `/api/v1/community/posts/{id}/report` | `{reason, detail}` | Report a post to moderators |
| GET | `/api/v1/community/crisis-resources` | — | Crisis helplines (also under `/assessment/crisis-resources`) |
| GET | `/api/v1/providers` | — | Verified provider directory |
| GET | `/api/v1/account/export` | — | Download all personal data (GDPR portability) |
| DELETE | `/api/v1/account` | — | Permanently delete account + all data (cascade) |
| POST | `/api/v1/account/erasure-request` | — | File a GDPR erasure request (30-day SLA) |
| POST | `/api/v1/feedback` | `{category, rating, message}` | Submit member feedback |
| POST | `/api/v1/partners/apply` | `{organization, contact_name, email, …}` | Apply to partner (public) |

---

## Configuration

### Frontend

`frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend

`backend/.env` (copy from `.env.example`):

| Variable | Default | Notes |
|---|---|---|
| `DATABASE_URL` | `sqlite:///./coreremedy.db` | Postgres example: `postgresql://user:pass@host:5432/coreremedy` |
| `JWT_SECRET` | `change-me-in-production` | **Change in production** |
| `JWT_ALGORITHM` | `HS256` | |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `1440` | |
| `CORS_ORIGINS` | `["http://localhost:3000","http://127.0.0.1:3000","http://localhost:3001"]` | JSON list of allowed origins |
| `EMAIL_PROVIDER` | `dev` | `dev` (print to console) · `smtp` · `resend` |
| `EMAIL_FROM` | `COREREMEDY <no-reply@coreremedy.org>` | Sender address for all emails |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASSWORD` / `SMTP_USE_TLS` | — | Required when `EMAIL_PROVIDER=smtp` |
| `RESEND_API_KEY` | — | Required when `EMAIL_PROVIDER=resend` |
| `FRONTEND_URL` | `http://localhost:3000` | Base URL for password-reset links in emails |
| `ENVIRONMENT` | `development` | `production` enforces a strong JWT secret |
| `ENFORCE_PASSWORD_BREACH` | `true` | HIBP k-anonymity breach check on register |
| `SENTRY_DSN` | — | Error tracking; sends events when set |

---

## Business Model

Core value is **free or near-free forever**. Revenue comes from partners, not from gating basic needs.

| Revenue stream | Description | Priority |
|---|---|---|
| B2B Partnerships | Vetted providers pay for verified customer introductions | High |
| Premium Membership | Power tools, priority support, advanced analytics ($3–8/month) | High |
| B2G Contracts | Governments contract COREREMEDY for digital basic services | Medium |
| API Licensing | Trust Layer + modules licensed to other orgs | Medium |
| Anonymized Insights | Trend reports sold to researchers/policymakers | Low |

**Never charged for:** health emergency information, safety alerts, essential financial planning basics.

---

## Design System

Defined in `src/app/globals.css` via Tailwind v4 `@theme` tokens and used across all pages:

- **Colors**
  - Primary — Deep Green `#1B5E20` (`--color-primary`)
  - Secondary — Warm Amber `#F57F17` (`--color-secondary`)
  - Accent — Clear Blue `#0277BD` (`--color-accent`)
  - Paper — Off-white `#FAFAF6` · Ink — Charcoal `#212121`
  - Gold — Champagne Gold `#D4AF37` · Gold Light `#F0DC9A` · Gold Deep `#B8860B`
- **Typography**
  - Headings: **Montserrat** (`--font-display`)
  - Body: **Source Sans 3** (`--font-body`)
  - Data: **IBM Plex Mono** (`--font-mono`)
- **Shape:** 12px+ radius cards, soft shadows, 8pt spacing grid
- **Components:** sticky header w/ dropdown + mobile hamburger, hero with dual CTA, trust bar, root cards, metrics band, FAQ accordion, member sidebar shell, progress bars, toast-style feedback messages

### The Member Universe (premium hub theme)

The member area (`/member/**`) is styled as a **deliberately different universe** from the public
site. All of it is scoped under `.hub-*` utility classes in `globals.css`, so the marketing site's
light green/amber/blue theme is untouched.

- **Backdrop:** deep emerald-black gradient (`#0A1210` → `#0E1D16`) with gold radial glows
- **Accents:** champagne gold (`#D4AF37` / `#F0DC9A`) — gold-gradient headlines, gold progress bars
- **Surfaces:** glass cards (`.hub-card`) with blur + gold top-edge accent and hover glow
- **Components:** `.hub-ring` (SVG resilience dial with gold gradient stroke), `.hub-sidebar`
  (sticky dark nav with gold active states), `.hub-avatar` (gold gradient initials),
  `.hub-btn-gold` / `.hub-btn-ghost`, `.hub-chip`, `.hub-banner` (hero), `.hub-auth` (login/register
  "universe entry" screens)
- **Auth pages** (`/member/login`, `/member/register`) use the full-bleed `.hub-auth` backdrop with
  a glowing gold logo tile to make signing in feel like entering a private space
- Respects `prefers-reduced-motion` (card/button transitions and tilt effects are disabled)

---

## Production Build & Deployment

### Build the frontend

```bash
cd frontend
npm run build     # type-checks + statically pre-renders every route
npm start         # serve the production build
```

`/roots/[slug]` pages are statically generated via `generateStaticParams` (SSG).

### Deploy

- **Frontend:** Vercel (set `NEXT_PUBLIC_API_URL` to the production API URL, `NEXT_PUBLIC_SENTRY_DSN`).
- **Backend:** Railway, Fly.io, or Render (see `backend/render.yaml` and `backend/Dockerfile`; set
  `DATABASE_URL` to PostgreSQL, `JWT_SECRET` to a strong random value, `CORS_ORIGINS` to the deployed
  frontend, `EMAIL_PROVIDER=resend|smtp`, and `SENTRY_DSN`).
- **Static site (optional):** Netlify or GitHub Pages — drop `coreremedy-website/` in as a static folder.
- **CI:** `.github/workflows/ci.yml` runs backend tests + frontend lint/build on every push/PR.

---

## Observability

- **Structured logging** (`app/logging_setup.py`): key-value/JSON formatter in production, human-readable
  in development. Request/response access logs and error logs go through the same logger.
- **Sentry** (`SENTRY_DSN`): backend exceptions are captured automatically via the SDK init in
  `app/main.py`; the frontend wires `@sentry/nextjs` through `src/instrumentation.ts` (no-op until the
  DSN is set).

---

## Testing & Verification

### What was verified in this build

- **Frontend production build** — `npm run build` passes (type-checked + static pre-render).
- **Lint** — `npm run lint` passes with zero errors (ESLint 9 + eslint-config-next).
- **Backend pytest suite** — 19 automated tests in `backend/tests/` (run with `python -m pytest -q`), covering:
  - auth: register, duplicate conflict, wrong password, `/me` guard
  - email verification: valid code, invalid code, resend
  - password reset: request (no user enumeration), full reset flow + new login
  - assessment: scoring, recommendations, member activation
  - health triage: urgent level, matched terms, sources, disclaimer
  - fact-check: sources + limits always returned
  - account export + permanent deletion
  - feedback + partner applications
  - rate limiting (register 11th request → 429)
  - community: pseudonymous posting, crisis-keyword auto-flag, report
  - crisis resources + verified provider directory
  - TOTP setup/enable/disable
  - GDPR erasure request
- **Backend smoke tests** — every endpoint exercised live.
- **Security headers** — `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security` on all responses.
- **End-to-end** — register → verify code → assess → dashboard → community → providers → 2FA setup → erasure request all return HTTP 200 with backend and frontend running together.

### Manual verification steps

```bash
# 1. Start backend
cd backend && uvicorn app.main:app --reload --port 8000
# 2. Start frontend
cd frontend && npm run dev
# 3. Browser
open http://localhost:3000/demo              # guided demo tour + one-click demo login
open http://localhost:3000/member/login      # "Try the demo account" button (demo@coreremedy.org / demo12345)
open http://localhost:3000/member/register   # create your own account (6-digit code is printed to the backend console)
open http://localhost:3000/member/verify     # enter the emailed code
open http://localhost:3000/member/assessment # take the check (BRS resilience scale)
open http://localhost:3000/member            # view dashboard
open http://localhost:3000/member/community  # anonymous posts + moderation-safe feed
open http://localhost:3000/member/providers  # verified provider directory
open http://localhost:3000/member/safety     # crisis helplines + scam alerts
open http://localhost:3000/member/settings   # 2FA, export, erasure request, delete
open http://localhost:3000/privacy           # privacy policy
open http://localhost:3000/partners          # partner application
open http://localhost:8000/docs              # explore the API
```

> **Dev email note:** verification codes are printed to the backend server console
> in development (no SMTP needed). In production, set `EMAIL_PROVIDER=resend|smtp`.

---

## Known Notes & Fixes

- **Google Fonts renaming:** `Source Sans Pro` was retired on Google Fonts and is served as **Source Sans 3**. `next/font` requires the new name.
- **Next.js 16 font exports:** available exports are verified against the bundled font-data (e.g. `Montserrat`, `Source_Sans_3`, `IBM_Plex_Mono`).
- **React lint rule `set-state-in-effect`:** data fetching in effects triggers the new React 19 eslint rule. All tool pages use the shared `useApiFetch` hook instead, which keeps the build and lint clean.
- **SQLite thread safety:** the engine passes `check_same_thread=False` for SQLite dev; PostgreSQL (production) doesn't need it.
- **psycopg2-binary** is listed in `requirements.txt` but is only needed for PostgreSQL. The local dev default (SQLite) runs without it.
- **Validated resilience scale:** the assessment now uses the Brief Resilience Scale (BRS), a free,
  peer-reviewed 6-item instrument with reverse-scored items. `resilience_index` blends the BRS mean
  with the seven root self-scores. CD-RISC was not used because it is a proprietary, license-restricted tool.
- **Demo vs real product:** the health symptom checker and truth fact-checker are intentionally simple,
  honest demonstrations of the product vision. A production build would add clinical review and real
  fact-check sources; the resilience and crisis-safety layers are already built on validated instruments.

---

## Roadmap

From the blueprint's 5-year plan:

- **Year 1 — Prove:** website + MVP platform live, 1,000 pilot members, 10,000 waitlist, baseline research published.
- **Year 2 — Learn:** full seven-root platform, 60,000 members, 1→3 cities, first impact report, 5 provider partnerships.
- **Year 3 — Scale:** 250,000 members, government pilot, API licensing, break-even.
- **Year 4 — Expand:** 1M members, 10+ cities, 2+ countries, Series A, third-party apps.
- **Year 5 — Deepen:** 3M+ members, policy influence via anonymized insights, regional expansion, self-sustaining ecosystem.

**North Star Metric:** *Verified improvements in member resilience outcomes per quarter.*

---

*COREREMEDY — solving the most important human problems at their very core. The root is the only place where a remedy can truly take hold.*
