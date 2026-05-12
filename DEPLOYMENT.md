# 🚀 SosoLobi - Production Deployment Guide

This guide covers everything you need to deploy SosoLobi to production.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Variables](#environment-variables)
3. [Database Setup](#database-setup)
4. [Deployment Options](#deployment-options)
5. [Post-Deployment Setup](#post-deployment-setup)
6. [Security Checklist](#security-checklist)
7. [Troubleshooting](#troubleshooting)

---

## 🔧 Prerequisites

Before deploying, ensure you have:

- ✅ A hosting platform account (Vercel, Netlify, Railway, etc.)
- ✅ A PostgreSQL database (Vercel Postgres, Supabase, Railway, Neon, etc.)
- ✅ WhatsApp Business account (or personal WhatsApp with business features)
- ✅ Git repository (GitHub, GitLab, Bitbucket)
- ✅ Domain name (optional but recommended)

---

## 🔐 Environment Variables

### Required Environment Variables

Copy `.env.example` to `.env.production` and configure the following:

```bash
# Database (PostgreSQL recommended for production)
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"

# NextAuth Configuration
NEXTAUTH_URL="https://yourdomain.com"  # Your production domain
NEXTAUTH_SECRET="generate-a-secure-32-character-secret"

# WhatsApp Configuration
NEXT_PUBLIC_WHATSAPP_PHONE="212665918441"  # Your WhatsApp number

# Optional: UploadThing for image uploads
UPLOADTHING_SECRET=""
UPLOADTHING_APP_ID=""

# Node Environment
NODE_ENV="production"
```

### How to Generate NEXTAUTH_SECRET

Choose one of these methods:

```bash
# Method 1: OpenSSL
openssl rand -base64 32

# Method 2: Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Method 3: Online
# Visit: https://generate-secret.vercel.app/32
```

⚠️ **IMPORTANT**: Never commit `.env` files to Git! They're already in `.gitignore`.

---

## 🗄️ Database Setup

### Option 1: Vercel Postgres (Recommended for Vercel deployments)

1. Go to your Vercel project dashboard
2. Navigate to the "Storage" tab
3. Click "Create Database" → Select "Postgres"
4. Copy the `DATABASE_URL` from the connection string
5. Add it to your environment variables

### Option 2: Supabase (Free tier available)

1. Sign up at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string (URI)
5. Format: `postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres`

### Option 3: Railway (Free tier available)

1. Sign up at [railway.app](https://railway.app)
2. Create a new project
3. Add a PostgreSQL database
4. Copy the `DATABASE_URL` from the variables tab

### Option 4: Neon (Serverless Postgres - Free tier)

1. Sign up at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string
4. Add `?sslmode=require` to the end

### Migrate Database Schema

After setting up your database:

```bash
# Update prisma/schema.prisma datasource provider to "postgresql"
# Then run:
pnpm prisma migrate deploy

# Or generate and push the schema:
pnpm prisma db push
```

### Seed Initial Data

Create an admin user and sample menu items:

```bash
# Update the seed script with your admin credentials
pnpm run seed
```

---

## 🌍 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

Vercel is the easiest option with zero configuration needed:

#### Step-by-Step Deployment:

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Ready for production"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure environment variables (see above)
   - Click "Deploy"

3. **Add Environment Variables**
   - In Vercel dashboard → Settings → Environment Variables
   - Add all required variables
   - Redeploy if needed

4. **Configure Database**
   - Create Vercel Postgres database (or use external provider)
   - Run migrations: Vercel will run `pnpm prisma generate` automatically
   - You may need to run migrations manually via terminal or build command

5. **Custom Domain (Optional)**
   - Go to Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed
   - Update `NEXTAUTH_URL` to your custom domain

#### Vercel Build Settings:
```
Framework Preset: Next.js
Build Command: pnpm build
Output Directory: .next
Install Command: pnpm install
Development Command: pnpm dev
```

---

### Option 2: Netlify

1. Connect your GitHub repository to Netlify
2. Configure build settings:
   ```
   Build command: pnpm build
   Publish directory: .next
   ```
3. Add environment variables in Netlify dashboard
4. Deploy

---

### Option 3: Railway

1. Sign up at [railway.app](https://railway.app)
2. Create new project from GitHub repo
3. Add PostgreSQL database
4. Configure environment variables
5. Deploy

---

### Option 4: Self-Hosted (VPS/Docker)

#### Using PM2 (Process Manager)

1. **Install dependencies on server:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   npm install -g pnpm pm2
   ```

2. **Clone and build:**
   ```bash
   git clone <your-repo-url>
   cd sosolobi
   pnpm install
   pnpm build
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env.production
   nano .env.production  # Edit with your values
   ```

4. **Run database migrations:**
   ```bash
   pnpm prisma migrate deploy
   pnpm run seed
   ```

5. **Start with PM2:**
   ```bash
   pm2 start pnpm --name "sosolobi" -- start
   pm2 save
   pm2 startup
   ```

6. **Configure Nginx as reverse proxy:**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

7. **Setup SSL with Let's Encrypt:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

## 📱 Post-Deployment Setup

### 1. Create Manager Account

After deployment, create your first manager account:

```bash
# Option A: Via seed script (recommended)
# Edit prisma/seed.ts with your email/password
pnpm run seed

# Option B: Via API
# Use the registration endpoint:
POST /api/auth/register
{
  "name": "Manager Name",
  "email": "manager@sosolobi.com",
  "password": "secure-password"
}
```

### 2. Add Menu Items

1. Log in to the dashboard at `https://yourdomain.com/login`
2. Navigate to Menu Management
3. Add your restaurant's menu items with:
   - Name (in English, French, and Dutch)
   - Description
   - Price (in Euros)
   - Category
   - Image URL
   - Availability status

### 3. Test Order Flow

1. Visit your site in all three languages (`/en`, `/fr`, `/nl`)
2. Add items to cart
3. Proceed to checkout
4. Fill in customer details
5. Click "Order via WhatsApp"
6. Verify the WhatsApp message format

### 4. Configure WhatsApp

1. Ensure `NEXT_PUBLIC_WHATSAPP_PHONE` is set correctly
2. Format: Country code + number (no +, no spaces, no dashes)
3. Example: For +212 665-918-441, use `212665918441`
4. Test by placing an order

---

## 🔒 Security Checklist

Before going live, verify these security measures:

### Environment & Configuration
- [ ] `NEXTAUTH_SECRET` is unique and not the default value
- [ ] `NEXTAUTH_URL` points to your production domain (HTTPS)
- [ ] All sensitive credentials are in environment variables (not hardcoded)
- [ ] `.env` files are in `.gitignore` (they are by default)
- [ ] `NODE_ENV=production` is set

### Database
- [ ] Database uses strong password
- [ ] Database access is restricted to your app's IP
- [ ] SSL/TLS connection is enabled for database
- [ ] Regular backups are configured

### Authentication
- [ ] Manager passwords are hashed (bcrypt - already implemented)
- [ ] Session strategy is JWT (already configured)
- [ ] Password requirements are reasonable (consider adding validation)

### Headers & HTTPS
- [ ] Site is served over HTTPS
- [ ] SSL certificate is valid
- [ ] HTTP redirects to HTTPS
- [ ] Security headers are configured (Vercel handles this automatically)

### General
- [ ] Dependencies are up to date: `pnpm update`
- [ ] No console.log statements with sensitive data
- [ ] Error messages don't expose system details
- [ ] Rate limiting is implemented (consider adding for auth endpoints)

---

## 🐛 Troubleshooting

### Build Errors

#### Error: "Cannot find module '@prisma/client'"
```bash
# Solution: Ensure prisma generate runs during build
pnpm prisma generate
pnpm build
```

#### Error: "DATABASE_URL environment variable not found"
```bash
# Solution: Check environment variables in your hosting platform
# Ensure DATABASE_URL is set correctly
```

### Database Issues

#### Error: "Can't reach database server"
```bash
# Solutions:
# 1. Verify DATABASE_URL is correct
# 2. Check database is running and accessible
# 3. Verify IP whitelist includes your host's IPs
# 4. For PostgreSQL, ensure SSL is properly configured
```

#### Migrations not applied
```bash
# Run migrations manually:
pnpm prisma migrate deploy

# Or push schema directly:
pnpm prisma db push
```

### Authentication Issues

#### Error: "NextAuth URL Configuration Error"
```bash
# Solution: Verify NEXTAUTH_URL matches your domain exactly
# Examples:
# Development: http://localhost:3000
# Production: https://sosolobi.com (no trailing slash)
```

#### Can't log in
```bash
# 1. Verify admin user exists in database
# 2. Check password is hashed correctly
# 3. Verify NEXTAUTH_SECRET is set
# 4. Check browser console for errors
```

### WhatsApp Integration

#### WhatsApp link doesn't work
```bash
# 1. Verify NEXT_PUBLIC_WHATSAPP_PHONE is set correctly
# 2. Check format: no + sign, no spaces, no dashes
# 3. Example: 212665918441 (not +212 665-918-441)
# 4. Test phone number format at: wa.me/212665918441
```

### Performance Issues

#### Slow page loads
```bash
# 1. Enable caching (Vercel handles this automatically)
# 2. Optimize images (use Next.js Image component)
# 3. Consider adding a CDN
# 4. Review database query performance
```

#### High database load
```bash
# 1. Add database indexes (already configured in schema)
# 2. Implement caching (consider Redis)
# 3. Review and optimize slow queries
# 4. Consider database scaling
```

---

## 📊 Monitoring & Maintenance

### Recommended Tools

- **Uptime Monitoring**: [UptimeRobot](https://uptimerobot.com) (free)
- **Error Tracking**: [Sentry](https://sentry.io) (free tier)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics) or Google Analytics
- **Database Monitoring**: Built-in dashboards (Vercel Postgres, Supabase, etc.)

### Regular Maintenance

- [ ] Weekly backup verification
- [ ] Monthly dependency updates: `pnpm update`
- [ ] Monitor error logs
- [ ] Review and optimize database
- [ ] Test order flow across all languages

---

## 🎯 Launch Checklist

Before announcing your site:

- [ ] All environment variables are set
- [ ] Database is migrated and seeded
- [ ] Manager account created and tested
- [ ] Menu items added in all languages
- [ ] Test orders placed successfully
- [ ] WhatsApp integration verified
- [ ] All pages load correctly in EN/FR/NL
- [ ] Mobile responsiveness verified
- [ ] SSL certificate is active
- [ ] Custom domain configured (if applicable)
- [ ] Analytics tracking set up
- [ ] Error monitoring configured
- [ ] Backup strategy implemented
- [ ] 404 and error pages tested

---

## 📞 Support & Resources

- **Next.js Documentation**: https://nextjs.org/docs
- **Prisma Documentation**: https://www.prisma.io/docs
- **NextAuth Documentation**: https://next-auth.js.org
- **next-intl Documentation**: https://next-intl-docs.vercel.app
- **Vercel Support**: https://vercel.com/support

---

## 🎉 You're Ready!

Your SosoLobi application is now production-ready. Follow this guide step by step, and you'll have a fully functional multi-language restaurant ordering system.

**Good luck with your launch! 🚀**
