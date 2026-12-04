# Online Teaching Academy Management & Learning Platform

A multi-tenant management and learning platform for online teaching academies — handling
admissions, classes, attendance, assignments, quizzes, fees/payments, staff payouts, and
parent/student communication in one system.

Built as a **FastAPI** backend + **React (Vite + TypeScript)** frontend, with role-based
dashboards for **Admin**, **Teacher**, **Student**, and **Parent** users.

## Features

- **Multi-tenancy** — each academy (tenant) has isolated data, users, and settings.
- **Role-based access** — Admin, Teacher, Student, and Parent roles with dedicated dashboards.
- **Academics** — academic years, classes, courses, schedules, assignments, quizzes, and
  progress tracking.
- **Attendance** — student attendance and HR (staff) attendance.
- **Families & admissions** — parent/family linking and student admission records.
- **Fees & payments** — fee management with **JazzCash** payment gateway integration.
- **Staff payouts** — teacher/staff payout tracking.
- **Notifications** — email, **WhatsApp Business Cloud API**, and **Twilio SMS** notifications.
- **Video classes** — **Jitsi Meet** integration and **Google Calendar / Google Meet** link
  generation for scheduled classes.
- **Resource sharing** — file uploads and downloadable learning resources.
- **Reports** — PDF report generation (ReportLab) and Excel export (openpyxl).

## Tech Stack

**Backend**
- [FastAPI](https://fastapi.tiangolo.com/) (Python), [SQLAlchemy](https://www.sqlalchemy.org/) 2.0, [Alembic](https://alembic.sqlalchemy.org/) migrations
- SQLite (dev) / PostgreSQL via `psycopg` (production)
- JWT auth (`python-jose`), password hashing (`passlib` + `bcrypt`)
- Rate limiting (`slowapi`), scheduled jobs (`APScheduler`)
- Pytest + httpx for testing

**Frontend**
- [React 19](https://react.dev/) + TypeScript + [Vite](https://vitejs.dev/)
- [MUI](https://mui.com/) (Material UI) component library
- [React Query](https://tanstack.com/query/latest) for server state
- React Router, React Hook Form + Zod validation, Recharts, Axios

## Project Structure

```
managemt/
├── backend/            # FastAPI application
│   ├── app/
│   │   ├── api/v1/     # API routes: one router file per resource in endpoints/, wired in router.py
│   │   ├── core/       # config, security, auth dependencies, rate limiting, scheduler
│   │   ├── db/         # database session/base
│   │   ├── models/     # SQLAlchemy models (tables)
│   │   ├── schemas/    # Pydantic schemas (request/response shapes)
│   │   ├── repositories/ # database queries only, always tenant-scoped
│   │   ├── services/   # business logic (rules, calculations, email, WhatsApp, payments)
│   │   └── pdf/        # PDF renderers: pure functions, data in, PDF bytes out
│   ├── alembic/        # database migrations
│   ├── tests/          # pytest test suite
│   ├── requirements.txt
│   └── .env.example
└── frontend/           # React + Vite application
    ├── src/
    │   ├── api/          # API client, one file per backend resource
    │   ├── auth/         # auth context, ProtectedRoute
    │   ├── components/   # app shell and shared UI
    │   ├── features/
    │   │   ├── admin/ teacher/ student/ parent/ superAdmin/ account/   # pages per role
    │   │   ├── modules/      # self-contained modules (exams, library): routes + nav
    │   │   ├── navigation/   # sidebar nav groups shared across pages
    │   │   └── shared/       # UI shared by several roles
    │   ├── pages/        # public pages (login, register, password reset)
    │   └── routes/
    │       ├── index.tsx     # mounts every route list below
    │       ├── guard.tsx     # AppRoute type + guard(roles, page)
    │       ├── public.tsx  superAdmin.tsx  teacher.tsx  student.tsx  parent.tsx  account.tsx
    │       └── admin/        # one file per admin module (fees, people, academics, …)
    └── .env.example
```

Request flow on the backend: **endpoint** (route, role check, input schema) → **service** (business rules) → **repository** (queries) → **model**. To add a frontend page, add one line to the matching file in `src/routes/` (and a nav entry if it should appear in the sidebar).

## Prerequisites

- Python 3.11+
- Node.js 18+ and npm
- (Optional, for production) PostgreSQL

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd managemt
```

### 2. Backend setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

pip install -r requirements-dev.txt

copy .env.example .env       # Windows
# cp .env.example .env       # macOS/Linux
```

Edit `backend/.env` and fill in the values you need (see
[Environment Variables](#environment-variables) below). At minimum, set a strong `JWT_SECRET`.

Run database migrations, then start the API:

```bash
alembic upgrade head
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`, with interactive docs at
`http://localhost:8000/docs` and a health check at `http://localhost:8000/health`.

### 3. Frontend setup

```bash
cd frontend
npm install

copy .env.example .env       # Windows
# cp .env.example .env       # macOS/Linux

npm run dev
```

The app will be available at `http://localhost:5173`.

### 4. Run backend tests

```bash
cd backend
pytest
```

## Deploy the frontend and backend separately on Vercel

Create one Vercel project for each app from this repository:

- **Frontend project:** set Root Directory to `frontend`. Set `VITE_API_BASE_URL` to the public backend URL ending in `/api/v1`, for example `https://your-backend.vercel.app/api/v1`. Set it for Production. The Vite config rejects a missing, local, non-HTTPS, or incorrectly versioned URL in production builds. Preview builds also need a valid API URL; to use previews, configure a preview backend and allow the preview frontend origin in that backend's CORS settings.
- **Backend project:** set Root Directory to `backend` (Framework Preset: FastAPI, entrypoint `app/main.py`). Add `ENVIRONMENT=production`, a PostgreSQL `DATABASE_URL` (prefer the provider's pooled connection string), a random `JWT_SECRET` of at least 32 characters, `CRON_SECRET`, and `CORS_ORIGINS` with the exact frontend origin and no trailing slash, for example `["https://your-frontend.vercel.app"]` or `https://your-frontend.vercel.app`. Set `FRONTEND_URL` to that origin too. Optionally set `CORS_ORIGIN_REGEX` to allow frontend preview URLs. With `ENVIRONMENT=production`, the app refuses to start if `JWT_SECRET` is weak, the database is SQLite, or `CORS_ORIGINS` contains localhost.

**Migrations run automatically.** On Vercel, every cold start runs `alembic upgrade head` (see `backend/app/db/migrate.py`) under a PostgreSQL advisory lock, so only one instance migrates and the others wait. When the schema is already current this is a single quick query. No manual migration step is needed after a deploy. Each environment migrates the database its `DATABASE_URL` points at, so give Preview its own database if you deploy backend previews. Check `GET /health/db` after a deploy: it returns the current migration revision, and a failed migration is logged in the function logs.

The three Vercel Cron jobs use `CRON_SECRET` to run monthly invoice generation, fee reminders, and overdue-invoice updates. After the first migration, create the initial platform super-admin from the backend CLI with `python -m app.cli create-super-admin`; it prompts for account details and does not insert a hard-coded account.

Vercel Functions have a read-only filesystem. On Vercel, uploads are written to `/tmp/uploads`, so they work but are temporary: they disappear when the instance is recycled. Configure durable object storage (Vercel Blob or S3) before relying on uploads in production. The Python function request-size limit also means large uploads need a direct-to-object-storage flow.

## Environment Variables

Each app has its own `.env.example` listing every variable it reads — **copy it to `.env` and
fill in real values**; never commit `.env` (it's already git-ignored).

### `backend/.env.example`

| Variable | Description |
|---|---|
| `APP_NAME`, `ENVIRONMENT` | App metadata |
| `DATABASE_URL` | SQLite for dev, PostgreSQL for production |
| `JWT_SECRET`, `JWT_ALGORITHM`, `JWT_ACCESS_EXPIRE_MINUTES`, `JWT_REFRESH_EXPIRE_DAYS` | Auth token settings — **generate a long random `JWT_SECRET`** |
| `CORS_ORIGINS` | Allowed frontend origins |
| `FRONTEND_URL` | Used to build links in emails |
| `REQUIRE_EMAIL_VERIFICATION` | Enforce email verification at login |
| `SMTP_*` | Outgoing email (verification/reset emails) |
| `WHATSAPP_*` | Meta WhatsApp Business Cloud API credentials for notifications |
| `JAZZCASH_*` | JazzCash payment gateway (merchant credentials, checkout/inquiry URLs) |
| `TWILIO_*` | Twilio SMS credentials |
| `JITSI_*` | Jitsi Meet video class configuration |
| `GOOGLE_*` | Google Calendar OAuth app (for Google Meet link generation) |

### `frontend/.env.example`

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Base URL of the backend API (e.g. `http://localhost:8000/api/v1`) |

All third-party integrations (SMTP, WhatsApp, JazzCash, Twilio, Jitsi, Google Calendar) are
**optional** — the app runs without them, but the related features will be disabled/inactive
until configured.

## Keeping secrets out of GitHub

This repo's `.gitignore` files (root, `backend/`, `frontend/`) already exclude `.env` and any
`.env.*` file except `.env.example`, along with virtual environments, databases (`*.db`),
`node_modules`, and build output. Only the `.env.example` templates (with placeholder values)
are meant to be committed.

## License

Add a license of your choice (e.g. MIT) before making this repository public.
