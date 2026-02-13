# KodNestCareers

**One placement platform for discovery, readiness, and resume excellence.**

Unified placement platform combining **Job Notification Tracker**, **Placement Readiness Platform**, and **AI Resume Builder** (aligned to PRD-KNC-001).

### Tech stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Zustand, Axios
- **Backend**: Next.js API routes, PostgreSQL, Prisma ORM, JWT auth (with role), bcrypt
- **Scraping**: Puppeteer (Indeed), Cheerio (remote job board), node-cron
- **AI**: OpenAI for resume tailoring and (optional) JD analysis
- **Deployment**: Dockerfile + docker-compose

### Quick Start

**For detailed setup instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)**

**Quick version:**

1. **Setup environment:**
   ```bash
   copy .env.example .env
   # Edit .env and add OPENAI_API_KEY and JWT_SECRET
   ```

2. **Start database:**
   ```bash
   docker-compose up -d db
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run migrations:**
   ```powershell
   # Windows PowerShell
   $env:DATABASE_URL="postgres://jobe:jobe_password@localhost:5433/jobe_db"
   npx prisma migrate deploy
   npx prisma generate
   ```

5. **Start app:**
   ```bash
   npm run dev
   ```

6. **Open:** http://localhost:3000

**For complete setup instructions, troubleshooting, and all options, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)**

### Core features (Phase 1 MVP)

- **Platform & identity**
  - Register / login with secure session (JWT in HTTP-only cookie).
  - Role-based access: **student** (default) and **admin** (for future `/admin` routes).
  - **Profile API**: skills, headline, summary, location, notification cadence (FR-004).

- **Job Notification Tracker**
  - Scheduled ingestion from Indeed and remote job board; parse, normalize, de-dup.
  - **Job state tracking**: New, Saved, Applied, Rejected, Selected, Archived (FR-107).
  - Filters: location, job type, keyword (server-side, URL-synced).
  - Stats: saved, applied, rejected, selected, archived.

- **AI Resume Builder**
  - **Multi-step form**: Personal, Experience, Education, Skills, Summary (FR-301).
  - **Live preview** (FR-303) and **ATS score** with improvement tips (FR-304).
  - **Print / Save as PDF** via browser print (FR-306).
  - Resume linked to **selected job** for job-aware tailoring (FR-402).

- **Placement Readiness**
  - **Prep plan** per job: JD-based skill extraction and **round mapping** (aptitude, coding, technical, HR) (FR-201–FR-203).
  - **Checklist tasks** with progress tracking and **readiness score** (FR-205).
  - Content suggestions by round (FR-206).

- **Unified suite**
  - **Shared dashboard**: Jobs | Resume Builder | Placement Prep (FR-403).
  - **Selected job context**: choose a job on Jobs, then open Resume or Prep to use that JD (FR-402).
  - **Profile** consumed across modules (FR-401).

### Folder structure (high level)

- `app/`
  - `page.tsx` – Landing
  - `login/`, `register/` – Auth
  - `dashboard/` – Layout + Jobs, Resume, Prep
  - `api/` – auth, jobs, applications, profile, resume (data, section, ats), prep, prep/task
- `lib/` – prisma, auth, validation, services (user, job, application, profile, resume, prep), scrapers
- `store/` – useFiltersStore, useAppStore (selected job)
- `middleware.ts` – Auth and RBAC (redirect unauthenticated, block non-admin from `/admin`)
- `prisma/schema.prisma` – User, Profile, Job, Application, Resume, ResumeSection, PrepPlan, PrepTask

### Build

```bash
npm run build
```

### PRD alignment

- **Phase 1 (MVP)**: Core auth, dashboard shell, job tracker baseline, resume baseline, readiness baseline — implemented.
- **Phase 2 (Scale)**: Ranking tuning, richer ATS guidance, reliability hardening, admin reporting — future.
- **Phase 3 (Optimize)**: Advanced personalization, more source connectors, analytics — future.

This codebase follows the KodNestCareers PRD (Document ID: PRD-KNC-001, Version 3.0) for product build, validation, and release.
