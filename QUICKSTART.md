# 🚀 SosoLobi - Quick Start Guide

Get your SosoLobi food ordering app up and running in minutes!

---

## ⚡ Quick Setup (5 minutes)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Setup Database

#### Option A: Use Supabase (Recommended - Free)

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Project Settings → Database
4. Copy the "Connection string" (URI format)
5. Replace `[YOUR-PASSWORD]` with your database password

#### Option B: Local PostgreSQL

```bash
# Make sure PostgreSQL is installed and running
createdb sosolobi
```

Your connection string will be: `postgresql://postgres:password@localhost:5432/sosolobi`

### Step 3: Configure Environment

Create `.env` file:

```env
DATABASE_URL="your-postgresql-connection-string-here"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="run-this-command-to-generate"
```

Generate a secure secret:

```bash
# Windows PowerShell
openssl rand -base64 32

# Or use this online: https://generate-secret.vercel.app/32
```

### Step 4: Initialize Database

```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma migrate dev --name init

# Seed with sample data (menu items + test accounts)
npm run seed
```

### Step 5: Launch! 🎉

```bash
npm run dev
```

Visit: **http://localhost:3000**

---

## 🔑 Test Accounts

After seeding, you can login with these accounts:

### Manager (Admin) Account
- **Email:** `manager@sosolobi.com`
- **Password:** `manager123`
- **Access:** Full dashboard, menu management, order management

### Customer Account
- **Email:** `customer@example.com`
- **Password:** `customer123`
- **Access:** Browse menu, place orders, track orders

---

## 🎯 What to Try First

### As a Customer:
1. Browse the menu at `/menu`
2. Add items to cart
3. Login with customer account
4. Place an order from `/checkout`
5. Track your order at `/orders`

### As a Manager:
1. Login with manager account
2. Visit dashboard at `/dashboard`
3. Add a new menu item at `/dashboard/menu`
4. Manage orders at `/dashboard/orders`
5. Update order statuses

---

## 🛠️ Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Run production build

# Database
npx prisma studio        # Open database GUI
npx prisma migrate dev   # Run migrations
npx prisma generate      # Regenerate client
npm run seed             # Seed sample data

# Troubleshooting
npm install              # Reinstall dependencies
npx prisma migrate reset # Reset database (WARNING: deletes all data)
```

---

## 📁 Key Files to Customize

### Brand/Styling
- [`tailwind.config.ts`](tailwind.config.ts) - Colors and theme
- [`app/globals.css`](app/globals.css) - Global styles

### Database
- [`prisma/schema.prisma`](prisma/schema.prisma) - Database models
- [`prisma/seed.ts`](prisma/seed.ts) - Sample data

### Configuration
- [`.env`](.env) - Environment variables
- [`next.config.js`](next.config.js) - Next.js config

---

## 🎨 Customizing Your Brand

### 1. Update Colors

Edit [`tailwind.config.ts`](tailwind.config.ts):

```ts
colors: {
  primary: {
    DEFAULT: '#YOUR_PRIMARY_COLOR',
    hover: '#YOUR_HOVER_COLOR',
  },
  dark: '#YOUR_DARK_COLOR',
  // ...
}
```

### 2. Change Logo Text

Edit [`components/header.tsx`](components/header.tsx):

```tsx
<span className="text-primary">Your</span>
<span>Brand</span>
```

### 3. Update Sample Data

Edit [`prisma/seed.ts`](prisma/seed.ts) to add your own menu items.

---

## 🌐 Deploying to Production

### Recommended: Vercel + Supabase

1. **Database:**
   - Use your Supabase connection string
   - Or use [Neon](https://neon.tech), [Railway](https://railway.app), etc.

2. **Deploy to Vercel:**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel
   ```

3. **Add Environment Variables** in Vercel Dashboard:
   - `DATABASE_URL`
   - `NEXTAUTH_URL` (your production URL)
   - `NEXTAUTH_SECRET`

4. **Run Migrations:**
   ```bash
   npx prisma migrate deploy
   ```

---

## 🐛 Troubleshooting

### "Module not found" errors
```bash
npm install
npx prisma generate
```

### Database connection errors
- Check your `DATABASE_URL` in `.env`
- Make sure PostgreSQL is running
- Verify credentials are correct

### "Prisma Client not generated"
```bash
npx prisma generate
```

### Port 3000 already in use
```bash
# Use a different port
npm run dev -- -p 3001
```

### Clear everything and start fresh
```bash
# WARNING: This deletes all data
npx prisma migrate reset
npm run seed
```

---

## 📚 Need More Help?

- Check the full [README.md](README.md)
- Review Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
- Prisma docs: [prisma.io/docs](https://prisma.io/docs)
- NextAuth docs: [next-auth.js.org](https://next-auth.js.org)

---

## 🎉 You're All Set!

Your SosoLobi food ordering app is ready to go. Start customizing and building your restaurant empire! 🍛

**Happy Coding!** ❤️
