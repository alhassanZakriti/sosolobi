# 🗄️ Database Migration Guide

Guide for migrating from SQLite (development) to PostgreSQL (production).

## 📋 Overview

SosoLobi uses:
- **SQLite** for local development (simple, file-based, no setup)
- **PostgreSQL** for production (scalable, reliable, feature-rich)

This guide covers migrating your database to production.

---

## 🚀 Quick Migration (New Production Database)

If you're deploying to production for the first time:

### 1. Update Prisma Schema

Edit `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"  // Change from "sqlite"
  url      = env("DATABASE_URL")
}
```

### 2. Set Production DATABASE_URL

Get your PostgreSQL connection string from your provider and set it:

```bash
# Format
postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public

# Examples in ENVIRONMENT-SETUP.md
```

### 3. Generate Prisma Client

```bash
pnpm prisma generate
```

### 4. Push Schema to Production Database

```bash
# Option A: Create and apply migration
pnpm prisma migrate deploy

# Option B: Push schema directly (faster, no migration files)
pnpm prisma db push
```

### 5. Seed Initial Data

```bash
pnpm run seed
```

**Done!** Your production database is ready.

---

## 📊 Migrating Existing Data (SQLite → PostgreSQL)

If you have data in SQLite that you want to migrate:

### Step 1: Export Data from SQLite

```bash
# Install sqlite3 if needed
npm install -g sqlite3

# Export to SQL file
sqlite3 prisma/dev.db .dump > backup.sql
```

### Step 2: Clean Up Export File

SQLite's export includes SQLite-specific commands. You need to clean it:

```bash
# Remove SQLite-specific commands
sed -i '/PRAGMA/d' backup.sql
sed -i '/BEGIN TRANSACTION/d' backup.sql
sed -i '/COMMIT/d' backup.sql

# Or manually edit the file to remove:
# - PRAGMA commands
# - BEGIN TRANSACTION / COMMIT
# - SQLite-specific syntax
```

### Step 3: Update Schema for PostgreSQL

```prisma
// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

### Step 4: Create PostgreSQL Database Schema

```bash
# Set production DATABASE_URL
export DATABASE_URL="postgresql://user:pass@host:5432/db"

# Push schema
pnpm prisma db push
```

### Step 5: Import Data

```bash
# Connect to PostgreSQL and import
psql $DATABASE_URL < backup.sql

# Or use pgAdmin / DataGrip for visual import
```

### Step 6: Verify Migration

```bash
# Check data
pnpm prisma studio
```

---

## 🔧 Database Provider Setup

### Vercel Postgres

**Setup:**
1. Go to Vercel Dashboard → Storage
2. Click "Create Database" → Postgres
3. Copy connection string
4. Add to environment variables

**Connection String Format:**
```bash
postgresql://default:xxx@xxx-pooler.region.vercel-storage.com:5432/verceldb
```

**Features:**
- ✅ Integrated with Vercel projects
- ✅ Automatic backups
- ✅ Connection pooling
- ✅ Free tier: 60 hours compute/month

---

### Supabase

**Setup:**
1. Sign up at [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings → Database
4. Copy connection string

**Connection String Format:**
```bash
postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

**Features:**
- ✅ Free tier: 500MB database
- ✅ Built-in admin panel
- ✅ Realtime features (optional)
- ✅ Row-level security

**Supabase-Specific Setup:**
```bash
# Add connection pooler for serverless
# Use "Transaction" mode for Prisma
postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:6543/postgres?pgbouncer=true
```

---

### Railway

**Setup:**
1. Sign up at [railway.app](https://railway.app)
2. Create new project
3. Add PostgreSQL service
4. Copy connection string

**Connection String Format:**
```bash
postgresql://postgres:[PASSWORD]@containers-us-west-1.railway.app:5432/railway
```

**Features:**
- ✅ Free tier: $5 credit/month
- ✅ Automatic backups
- ✅ Easy deployment
- ✅ Volume persistence

---

### Neon (Serverless Postgres)

**Setup:**
1. Sign up at [neon.tech](https://neon.tech)
2. Create new project
3. Copy connection string

**Connection String Format:**
```bash
postgresql://[USER]:[PASSWORD]@[ENDPOINT].neon.tech/[DATABASE]?sslmode=require
```

**Features:**
- ✅ Free tier: 3GB storage
- ✅ Serverless (auto-suspend when idle)
- ✅ Branching (database branches like Git)
- ✅ Instant cold starts

**Note**: Always add `?sslmode=require` for Neon

---

## 🔄 Schema Differences (SQLite vs PostgreSQL)

### Data Types

Most types are compatible, but watch for:

| SQLite | PostgreSQL | Notes |
|--------|------------|-------|
| `TEXT` | `TEXT` | ✅ Same |
| `INTEGER` | `INTEGER` | ✅ Same |
| `REAL` | `DOUBLE PRECISION` | ✅ Compatible |
| `BLOB` | `BYTEA` | ⚠️ Binary data format differs |
| Auto-increment | `SERIAL` | ⚠️ Implementation differs |

### Schema Changes

Prisma handles most differences automatically. Current schema is compatible with both.

---

## 🗃️ Backup & Restore

### Backup PostgreSQL Database

```bash
# Using pg_dump
pg_dump $DATABASE_URL > backup.sql

# Or from remote host
pg_dump -h host -U user -d database > backup.sql

# Compressed backup
pg_dump $DATABASE_URL | gzip > backup.sql.gz
```

### Restore PostgreSQL Database

```bash
# From SQL file
psql $DATABASE_URL < backup.sql

# From compressed backup
gunzip -c backup.sql.gz | psql $DATABASE_URL
```

### Automated Backups

Most providers offer automatic backups:
- **Vercel Postgres**: Automatic daily backups (paid plans)
- **Supabase**: Daily backups on Pro plan
- **Railway**: Volume snapshots
- **Neon**: Point-in-time restore (paid plans)

---

## 🔍 Verify Database Connection

### Test Connection

```bash
# Using Prisma
pnpm prisma db pull

# Or validate schema
pnpm prisma validate
```

### View Data

```bash
# Open Prisma Studio
pnpm prisma studio

# Access at: http://localhost:5555
```

### Check Database Version

```bash
# PostgreSQL version
psql $DATABASE_URL -c "SELECT version();"
```

---

## 📊 Performance Tips

### Indexes

Current schema includes indexes on:
- `User.email`
- `MenuItem.category`
- `MenuItem.isAvailable`
- `Order.status`
- `Order.createdAt`
- `OrderItem.orderId`
- `OrderItem.menuItemId`

These are already defined in `schema.prisma` and will be created automatically.

### Connection Pooling

For serverless deployments (Vercel, Netlify), use connection pooling:

```bash
# Supabase Transaction mode
postgresql://user:pass@host:6543/db?pgbouncer=true

# Or use Prisma Data Proxy (paid)
# https://www.prisma.io/data-platform
```

### Query Optimization

```typescript
// Use select to fetch only needed fields
const users = await prisma.user.findMany({
  select: { id: true, email: true }
})

// Use include for relations
const orders = await prisma.order.findMany({
  include: { items: true }
})

// Use pagination
const orders = await prisma.order.findMany({
  take: 20,
  skip: 0,
  orderBy: { createdAt: 'desc' }
})
```

---

## 🐛 Common Issues

### Issue: "Can't reach database server"

**Solutions:**
1. Check `DATABASE_URL` is correct
2. Verify database is running
3. Check IP whitelist/firewall
4. For PostgreSQL, ensure SSL is configured
5. Test connection: `psql $DATABASE_URL`

### Issue: "SSL connection required"

**Solutions:**
```bash
# Add SSL mode to connection string
DATABASE_URL="postgresql://user:pass@host:5432/db?sslmode=require"

# Or disable SSL verification (not recommended for production)
DATABASE_URL="postgresql://user:pass@host:5432/db?sslmode=no-verify"
```

### Issue: "Too many connections"

**Solutions:**
1. Use connection pooling
2. Reduce connection pool size in Prisma
3. Upgrade database plan
4. Close connections properly

### Issue: "Migration failed"

**Solutions:**
```bash
# Reset database (⚠️ deletes all data)
pnpm prisma migrate reset

# Or push schema directly
pnpm prisma db push --force-reset
```

---

## 📚 Useful Commands

### Prisma Commands

```bash
# Generate Prisma Client
pnpm prisma generate

# Push schema (no migration files)
pnpm prisma db push

# Create and apply migration
pnpm prisma migrate dev --name init

# Apply migrations (production)
pnpm prisma migrate deploy

# Reset database (⚠️ deletes all data)
pnpm prisma migrate reset

# Open Prisma Studio
pnpm prisma studio

# Validate schema
pnpm prisma validate

# Pull schema from database
pnpm prisma db pull
```

### PostgreSQL Commands

```bash
# Connect to database
psql $DATABASE_URL

# List databases
\l

# List tables
\dt

# Describe table
\d table_name

# Run SQL
SELECT * FROM "User";

# Exit
\q
```

---

## ✅ Migration Checklist

Before migrating to production:

- [ ] Backup SQLite database (if needed)
- [ ] PostgreSQL database created
- [ ] `DATABASE_URL` set in environment
- [ ] Update `schema.prisma` provider to "postgresql"
- [ ] Run `pnpm prisma generate`
- [ ] Run `pnpm prisma db push` or `migrate deploy`
- [ ] Run `pnpm run seed` (if needed)
- [ ] Verify data in Prisma Studio
- [ ] Test application with new database
- [ ] Setup automated backups
- [ ] Document connection details securely

---

## 🎯 Next Steps

After successful migration:

1. **Test Everything**: Place test orders, verify data
2. **Monitor Performance**: Check query speeds
3. **Setup Backups**: Automate daily backups
4. **Document**: Save connection details securely
5. **Optimize**: Add indexes if needed

---

For full deployment guide, see [DEPLOYMENT.md](./DEPLOYMENT.md)
