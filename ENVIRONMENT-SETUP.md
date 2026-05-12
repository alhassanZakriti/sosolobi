# 🌍 Environment Variables Guide

Complete guide for configuring SosoLobi environment variables for development and production.

## 📁 Environment Files

- `.env` - Local development (not committed to Git)
- `.env.example` - Template with all variables (committed to Git)
- `.env.production` - Production values (not committed to Git)

## 🔐 Required Variables

### 1. DATABASE_URL

**Purpose**: Database connection string

**Development** (SQLite):
```bash
DATABASE_URL="file:./dev.db"
```

**Production** (PostgreSQL - Recommended):
```bash
# Format
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"

# Vercel Postgres
DATABASE_URL="postgres://username:password@host.vercel-storage.com:5432/database"

# Supabase
DATABASE_URL="postgresql://postgres:password@db.supabase.co:5432/postgres"

# Railway
DATABASE_URL="postgresql://postgres:password@containers.railway.app:5432/railway"

# Neon (Serverless)
DATABASE_URL="postgresql://user:password@ep-cool-name.region.neon.tech/dbname?sslmode=require"
```

**Notes**:
- SQLite is file-based, great for development but not recommended for production
- PostgreSQL is recommended for production (scalable, reliable, feature-rich)
- After changing database, run: `pnpm prisma migrate deploy`

---

### 2. NEXTAUTH_URL

**Purpose**: Base URL for NextAuth authentication callbacks

**Development**:
```bash
NEXTAUTH_URL="http://localhost:3000"
```

**Production**:
```bash
NEXTAUTH_URL="https://yourdomain.com"
# or
NEXTAUTH_URL="https://yourproject.vercel.app"
```

**Important**:
- Must be the exact URL users access your site from
- No trailing slash
- Must use HTTPS in production
- Update this when changing domains

---

### 3. NEXTAUTH_SECRET

**Purpose**: Secret key for encrypting JWT tokens and session cookies

**Generate New Secret**:
```bash
# Option 1: OpenSSL (Mac/Linux)
openssl rand -base64 32

# Option 2: Node.js (All platforms)
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Option 3: PowerShell (Windows)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
```

**Example**:
```bash
NEXTAUTH_SECRET="zWvw5300gUEaRZt4XThU3v7bUz5xZtNJJquF23TLEsE="
```

**Security Notes**:
- ⚠️ MUST be different in production than development
- ⚠️ Never commit this to Git
- ⚠️ Minimum 32 characters
- ⚠️ Keep this secret secure
- If compromised, all sessions will be invalidated when changed

---

### 4. NEXT_PUBLIC_WHATSAPP_PHONE

**Purpose**: Restaurant's WhatsApp number for receiving orders

**Format**: Country code + number (no +, no spaces, no dashes)

**Examples**:
```bash
# Morocco: +212 665-918-441
NEXT_PUBLIC_WHATSAPP_PHONE="212665918441"

# Netherlands: +31 6 12345678
NEXT_PUBLIC_WHATSAPP_PHONE="31612345678"

# France: +33 6 12 34 56 78
NEXT_PUBLIC_WHATSAPP_PHONE="33612345678"

# USA: +1 (555) 123-4567
NEXT_PUBLIC_WHATSAPP_PHONE="15551234567"
```

**How to Get Your WhatsApp Number**:
1. Open WhatsApp on your phone
2. Go to Settings → Profile
3. Your number is displayed at the top
4. Remove the + sign and all spaces/dashes
5. Start with country code

**Test Your Number**:
- Visit: `https://wa.me/212665918441` (replace with your number)
- If WhatsApp opens, the format is correct

**Notes**:
- Prefix `NEXT_PUBLIC_` makes it available to browser code
- Orders will be sent to this number via WhatsApp Web/App
- Ensure this number has WhatsApp installed and active

---

## 🔧 Optional Variables

### UPLOADTHING_SECRET & UPLOADTHING_APP_ID

**Purpose**: Enable image uploads for menu items

**Get These Values**:
1. Sign up at https://uploadthing.com
2. Create a new app
3. Copy the Secret and App ID

**Configuration**:
```bash
UPLOADTHING_SECRET="sk_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxx"
UPLOADTHING_APP_ID="xxxxxxxxxxxx"
```

**If Not Configured**:
- You'll need to use external image URLs (Unsplash, Cloudinary, etc.)
- Direct URL entry in menu item creation
- No direct file uploads from dashboard

---

### NODE_ENV

**Purpose**: Define application environment

**Values**:
```bash
# Development (default)
NODE_ENV="development"

# Production (automatically set by most hosts)
NODE_ENV="production"
```

**Notes**:
- Usually set automatically by hosting platform
- Affects caching, error handling, and optimizations
- Don't set manually unless needed

---

## 📋 Quick Setup Guide

### For Development

1. **Copy the example file**:
   ```bash
   cp .env.example .env
   ```

2. **Update these values**:
   ```bash
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
   NEXT_PUBLIC_WHATSAPP_PHONE="212665918441"
   ```

3. **Run database migrations**:
   ```bash
   pnpm prisma migrate dev
   pnpm run seed
   ```

4. **Start development server**:
   ```bash
   pnpm dev
   ```

---

### For Production (Vercel Example)

1. **In Vercel Dashboard** → Your Project → Settings → Environment Variables

2. **Add these variables**:
   ```
   DATABASE_URL = postgresql://user:pass@host:5432/db
   NEXTAUTH_URL = https://yourdomain.vercel.app
   NEXTAUTH_SECRET = [generate new 32-char secret]
   NEXT_PUBLIC_WHATSAPP_PHONE = 212665918441
   NODE_ENV = production
   ```

3. **Select environment**: Production, Preview, Development

4. **Redeploy** if already deployed

---

## 🔒 Security Best Practices

### ✅ DO:
- Keep `.env` in `.gitignore` (it already is)
- Use different secrets for development and production
- Generate strong, random secrets (32+ characters)
- Store production secrets in hosting platform's environment variables
- Rotate secrets if compromised
- Document what each variable does (this file!)

### ❌ DON'T:
- Commit `.env` files to Git
- Share your `.env` file via chat/email
- Use default/example secrets in production
- Hardcode secrets in source code
- Use the same secrets across multiple projects
- Share your `NEXTAUTH_SECRET` publicly

---

## 🐛 Troubleshooting

### "Environment variable not found"

**Problem**: App can't find an environment variable

**Solutions**:
1. Check variable name spelling (case-sensitive)
2. Restart development server after changing .env
3. In production, verify variable is set in hosting dashboard
4. Ensure variable names match exactly

### "NextAuth URL Configuration Error"

**Problem**: NextAuth can't determine the base URL

**Solutions**:
1. Verify `NEXTAUTH_URL` is set
2. Ensure no trailing slash
3. In production, use full HTTPS URL
4. Redeploy after changing

### "Can't connect to database"

**Problem**: Database connection fails

**Solutions**:
1. Verify `DATABASE_URL` format is correct
2. Check database is running and accessible
3. For PostgreSQL, ensure SSL mode is correct
4. Verify firewall/IP whitelist allows connection
5. Test connection with Prisma: `pnpm prisma db pull`

### "WhatsApp link doesn't work"

**Problem**: Clicking "Order via WhatsApp" doesn't open WhatsApp

**Solutions**:
1. Verify `NEXT_PUBLIC_WHATSAPP_PHONE` is set
2. Check format: no +, no spaces, no dashes
3. Test directly: `https://wa.me/212665918441`
4. Ensure WhatsApp is installed on device
5. Restart dev server after changing variable

---

## 📚 References

- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [NextAuth Configuration](https://next-auth.js.org/configuration/options)
- [Prisma Connection URLs](https://www.prisma.io/docs/reference/database-reference/connection-urls)
- [WhatsApp API Documentation](https://developers.facebook.com/docs/whatsapp)

---

## 🎯 Validation Checklist

Before deploying, verify:

- [ ] All required variables are set
- [ ] `NEXTAUTH_SECRET` is 32+ characters and unique
- [ ] `NEXTAUTH_URL` points to correct domain (HTTPS in production)
- [ ] `DATABASE_URL` connects successfully
- [ ] `NEXT_PUBLIC_WHATSAPP_PHONE` format is correct
- [ ] No `.env` files in Git repository
- [ ] Production variables are different from development
- [ ] Test WhatsApp number with `wa.me/[number]`

---

Need help? Check [DEPLOYMENT.md](./DEPLOYMENT.md) for full deployment guide.
