# KodNestCareers - Quick Start

## 🚀 Fastest Way to Get Started

### Prerequisites Check
```bash
node --version    # Should be v18+
npm --version     # Should be v8+
docker --version  # Optional but recommended
```

### Step-by-Step (5 minutes)

#### 1. Setup Environment
```bash
# Copy environment template
copy .env.example .env

# Edit .env and add:
# - OPENAI_API_KEY=sk-your-key-here
# - JWT_SECRET=your-random-32-char-string
```

#### 2. Start Database (Docker)
```bash
docker-compose up -d db
```

#### 3. Install Dependencies
```bash
npm install
```

#### 4. Setup Database
```powershell
# Windows PowerShell
$env:DATABASE_URL="postgres://jobe:jobe_password@localhost:5433/jobe_db"
npx prisma migrate deploy
npx prisma generate
```

```bash
# Linux/Mac
DATABASE_URL="postgres://jobe:jobe_password@localhost:5433/jobe_db" npx prisma migrate deploy
npx prisma generate
```

#### 5. Start Application
```bash
npm run dev
```

#### 6. Open Browser
```
http://localhost:3000
```

---

## 📋 Common Commands

### Database
```bash
# View database in browser
npx prisma studio

# Create migration
npx prisma migrate dev --name migration_name

# Reset database (⚠️ deletes data)
npx prisma migrate reset

# Check migration status
npx prisma migrate status
```

### Development
```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Docker
```bash
# Start database only
docker-compose up -d db

# Start everything
docker-compose up --build

# View logs
docker-compose logs -f

# Stop everything
docker-compose down
```

---

## 🔧 Environment Variables

**Required in `.env`:**
```env
DATABASE_URL=postgres://jobe:jobe_password@localhost:5433/jobe_db
JWT_SECRET=your-secret-key-here
OPENAI_API_KEY=sk-your-openai-key-here
```

**For Docker:** Use `db:5432` instead of `localhost:5433` in DATABASE_URL

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Can't connect to database | Check Docker is running: `docker-compose ps` |
| Port 3000 in use | Change port: `npm run dev -- -p 3001` |
| Migration fails | Check DATABASE_URL is correct |
| Module not found | Run `npm install` again |
| OpenAI error | Verify API key in `.env` |

---

## 📚 Full Documentation

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions.
