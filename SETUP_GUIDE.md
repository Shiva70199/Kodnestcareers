# KodNestCareers - Complete Setup Guide

This guide will walk you through setting up and running the KodNestCareers application from scratch.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Option A: Docker Setup (Recommended)](#option-a-docker-setup-recommended)
3. [Option B: Local Development Setup](#option-b-local-development-setup)
4. [Environment Variables](#environment-variables)
5. [Database Setup](#database-setup)
6. [Running the Application](#running-the-application)
7. [Verifying the Setup](#verifying-the-setup)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **PostgreSQL** (v14 or higher) - Only if not using Docker
   - Download from: https://www.postgresql.org/download/
   - Or use Docker (recommended)

3. **Docker Desktop** (Optional but Recommended)
   - Download from: https://www.docker.com/products/docker-desktop/
   - Verify: `docker --version` and `docker-compose --version`

4. **Git** (for cloning the repository)
   - Download from: https://git-scm.com/downloads

### Required API Keys

1. **OpenAI API Key**
   - Sign up at: https://platform.openai.com/
   - Create an API key from: https://platform.openai.com/api-keys
   - Keep this secure - you'll need it for the `.env` file

---

## Option A: Docker Setup (Recommended)

This is the easiest way to run the entire application stack.

### Step 1: Clone/Download the Project

```bash
cd "D:\Job Ecosystem"
# Or navigate to your project directory
```

### Step 2: Create Environment File

1. Copy the example environment file:
   ```bash
   copy .env.example .env
   ```
   (On Linux/Mac: `cp .env.example .env`)

2. Open `.env` in a text editor and update:

```env
DATABASE_URL=postgres://jobe:jobe_password@db:5432/jobe_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
OPENAI_API_KEY=sk-your-actual-openai-api-key-here
```

**Important Notes:**
- Replace `your-super-secret-jwt-key-change-this-in-production` with a strong random string (at least 32 characters)
- Replace `sk-your-actual-openai-api-key-here` with your actual OpenAI API key
- The `DATABASE_URL` uses `db:5432` because Docker containers communicate via service names

### Step 3: Start the Database Only (For Migrations)

First, start just the database:

```bash
docker-compose up -d db
```

Wait 10-15 seconds for PostgreSQL to initialize.

### Step 4: Run Database Migrations

Since you're running migrations from your host machine, use `localhost:5433`:

**On Windows PowerShell:**
```powershell
$env:DATABASE_URL="postgres://jobe:jobe_password@localhost:5433/jobe_db"
npx prisma migrate deploy
```

**On Windows CMD:**
```cmd
set DATABASE_URL=postgres://jobe:jobe_password@localhost:5433/jobe_db
npx prisma migrate deploy
```

**On Linux/Mac:**
```bash
DATABASE_URL="postgres://jobe:jobe_password@localhost:5433/jobe_db" npx prisma migrate deploy
```

**Or** update your `.env` temporarily:
```env
DATABASE_URL=postgres://jobe:jobe_password@localhost:5433/jobe_db
```

Then run:
```bash
npx prisma migrate deploy
```

### Step 5: Install Dependencies Locally

You need Node.js dependencies for running migrations and development:

```bash
npm install
```

### Step 6: Generate Prisma Client

```bash
npx prisma generate
```

### Step 7: Start the Application

**Option 1: Development Mode (Recommended for development)**
```bash
# Make sure DATABASE_URL in .env points to localhost:5433 for local dev
npm run dev
```

**Option 2: Docker Compose (Full stack)**
```bash
# First, ensure .env has DATABASE_URL=postgres://jobe:jobe_password@db:5432/jobe_db
docker-compose up --build
```

**Note:** The Docker build may fail due to bcrypt native module issues. If so, use Option 1 (local development).

---

## Option B: Local Development Setup

If you prefer not to use Docker or want to run everything locally.

### Step 1: Install PostgreSQL Locally

1. Download and install PostgreSQL from: https://www.postgresql.org/download/
2. During installation:
   - Remember the password you set for the `postgres` user
   - Note the port (default is `5432`)

### Step 2: Create Database and User

Open PostgreSQL command line (`psql`) or pgAdmin:

```sql
-- Connect as postgres superuser
CREATE USER jobe WITH PASSWORD 'jobe_password';
CREATE DATABASE jobe_db OWNER jobe;
GRANT ALL PRIVILEGES ON DATABASE jobe_db TO jobe;
\q
```

### Step 3: Configure Environment Variables

Create `.env` file:

```env
DATABASE_URL=postgres://jobe:jobe_password@localhost:5432/jobe_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
OPENAI_API_KEY=sk-your-actual-openai-api-key-here
```

**Important:**
- Replace `localhost:5432` with your PostgreSQL host/port if different
- Use your actual PostgreSQL password if you changed it
- Set a strong JWT_SECRET (32+ random characters)
- Add your OpenAI API key

### Step 4: Install Dependencies

```bash
npm install
```

### Step 5: Run Database Migrations

```bash
npx prisma migrate dev --name init
```

This will:
- Create all tables (User, Profile, Job, Application, Resume, ResumeSection, PrepPlan, PrepTask)
- Set up indexes and foreign keys
- Generate Prisma Client

### Step 6: Generate Prisma Client

```bash
npx prisma generate
```

### Step 7: Start Development Server

```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

---

## Environment Variables

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgres://user:password@host:port/database` |
| `JWT_SECRET` | Secret key for JWT token signing | `your-random-secret-key-32-chars-min` |
| `OPENAI_API_KEY` | OpenAI API key for resume AI features | `sk-...` |

### DATABASE_URL Format

```
postgres://[username]:[password]@[host]:[port]/[database]
```

**Examples:**
- Docker (from host): `postgres://jobe:jobe_password@localhost:5433/jobe_db`
- Docker (from container): `postgres://jobe:jobe_password@db:5432/jobe_db`
- Local PostgreSQL: `postgres://jobe:jobe_password@localhost:5432/jobe_db`
- Remote PostgreSQL: `postgres://user:pass@your-server.com:5432/jobe_db`

### Generating a Secure JWT_SECRET

**On Windows PowerShell:**
```powershell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | ForEach-Object {[char]$_})
```

**On Linux/Mac:**
```bash
openssl rand -base64 32
```

**Online:** Use a password generator to create a 32+ character random string.

---

## Database Setup

### Understanding the Schema

The application uses the following main tables:

1. **User** - User accounts (email, password, role)
2. **Profile** - User profiles (skills, headline, summary, preferences)
3. **Job** - Job postings from scrapers
4. **Application** - User job applications with status tracking
5. **Resume** - User resumes
6. **ResumeSection** - Resume sections (personal, experience, education, etc.)
7. **PrepPlan** - Placement preparation plans per job
8. **PrepTask** - Checklist tasks for prep plans

### Migration Commands

**Create a new migration:**
```bash
npx prisma migrate dev --name your_migration_name
```

**Apply migrations (production):**
```bash
npx prisma migrate deploy
```

**Reset database (⚠️ deletes all data):**
```bash
npx prisma migrate reset
```

**View database in Prisma Studio:**
```bash
npx prisma studio
```

### Verifying Database Connection

Test your database connection:

```bash
npx prisma db pull
```

If successful, you'll see your database schema. If it fails, check:
- Database is running
- DATABASE_URL is correct
- User has proper permissions

---

## Running the Application

### Development Mode

```bash
npm run dev
```

- Runs on: `http://localhost:3000`
- Hot reload enabled
- Detailed error messages
- Accessible from: `http://localhost:3000`

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Docker Production

```bash
docker-compose up --build
```

**Note:** If Docker build fails with bcrypt errors, you may need to:
1. Use local development mode instead
2. Or fix the Dockerfile to rebuild native modules

---

## Verifying the Setup

### 1. Check Database Connection

```bash
npx prisma studio
```

This opens a web UI at `http://localhost:5555` where you can browse your database tables.

### 2. Test the Application

1. **Open:** http://localhost:3000
2. **Register** a new account:
   - Click "Create account"
   - Fill in name, email, password
   - You should be redirected to the dashboard

3. **Check Dashboard:**
   - You should see the Jobs page
   - Navigation: Jobs | Resume Builder | Placement Prep

4. **Test Resume Builder:**
   - Click "Resume Builder" in sidebar
   - Fill in personal info, experience, etc.
   - Click "Check ATS Score"
   - Click "Print / Save PDF"

5. **Test Job Selection:**
   - Go to Jobs page
   - Click "Use for Resume & Prep" on any job
   - Go to Resume Builder or Prep - it should be linked to that job

### 3. Check Logs

**Development mode:** Check the terminal for any errors.

**Docker mode:**
```bash
docker-compose logs -f web
docker-compose logs -f db
```

---

## Troubleshooting

### Database Connection Issues

**Error: `Can't reach database server at db:5432`**

**Solution:**
- If using Docker: Ensure database container is running: `docker-compose ps`
- If running locally: Check PostgreSQL is running
- Verify DATABASE_URL in `.env` matches your setup
- For local dev with Docker DB: Use `localhost:5433` instead of `db:5432`

**Error: `password authentication failed`**

**Solution:**
- Verify username/password in DATABASE_URL
- Check PostgreSQL user exists and has correct password
- Reset password: `ALTER USER jobe WITH PASSWORD 'new_password';`

### Migration Issues

**Error: `Migration failed`**

**Solution:**
- Check database connection first
- Ensure no other migrations are pending
- Try: `npx prisma migrate reset` (⚠️ deletes data)
- Or manually fix migration SQL if needed

**Error: `Table already exists`**

**Solution:**
- Database may already have tables
- Use `npx prisma migrate resolve --applied <migration_name>` to mark as applied
- Or reset: `npx prisma migrate reset`

### Build Issues

**Error: `bcrypt: invalid ELF header` (Docker)**

**Solution:**
- This happens when native modules aren't rebuilt for Linux
- Use local development mode instead: `npm run dev`
- Or fix Dockerfile to rebuild modules (add `npm rebuild` step)

**Error: `Module not found`**

**Solution:**
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then `npm install`
- Check Node.js version: `node --version` (should be v18+)

### Application Errors

**Error: `Unauthorized` when accessing dashboard**

**Solution:**
- Clear cookies and try logging in again
- Check JWT_SECRET is set in `.env`
- Verify token in browser DevTools > Application > Cookies

**Error: `OpenAI API key not configured`**

**Solution:**
- Add OPENAI_API_KEY to `.env`
- Restart the development server
- Verify key is valid at: https://platform.openai.com/api-keys

**Jobs not showing**

**Solution:**
- Check if scrapers are running (they run hourly)
- Manually trigger: Check `scripts/cron.ts` and run it
- Verify Job table has data: `npx prisma studio`

### Port Already in Use

**Error: `Port 3000 is already in use`**

**Solution:**
- Find process using port: `netstat -ano | findstr :3000` (Windows) or `lsof -i :3000` (Mac/Linux)
- Kill process or change port in `package.json`: `"dev": "next dev -p 3001"`

**Error: `Port 5433 is already in use`**

**Solution:**
- Another PostgreSQL instance may be running
- Change port in `docker-compose.yml`: `'5434:5432'`
- Update DATABASE_URL accordingly

---

## Quick Start Checklist

- [ ] Node.js v18+ installed
- [ ] Docker Desktop installed (optional)
- [ ] PostgreSQL installed (if not using Docker)
- [ ] OpenAI API key obtained
- [ ] `.env` file created with correct values
- [ ] Dependencies installed (`npm install`)
- [ ] Database running (Docker or local)
- [ ] Migrations applied (`npx prisma migrate deploy`)
- [ ] Prisma Client generated (`npx prisma generate`)
- [ ] Application started (`npm run dev`)
- [ ] Tested registration and login
- [ ] Verified dashboard loads

---

## Additional Resources

- **Prisma Docs:** https://www.prisma.io/docs
- **Next.js Docs:** https://nextjs.org/docs
- **PostgreSQL Docs:** https://www.postgresql.org/docs/
- **Docker Docs:** https://docs.docker.com/

---

## Need Help?

If you encounter issues not covered here:

1. Check the application logs
2. Verify all environment variables are set
3. Ensure database is accessible
4. Review Prisma migration status: `npx prisma migrate status`
5. Check Node.js and npm versions match requirements

---

**Last Updated:** February 2026  
**Version:** KodNestCareers Phase 1 MVP
