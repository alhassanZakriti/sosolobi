# 🍛 SosoLobi - Surinamese Restaurant Food Ordering App

A premium, full-stack food ordering web application built with **Next.js 16+** (App Router), inspired by Glovo, for the authentic Surinamese restaurant **SosoLobi**.

![SosoLobi](https://img.shields.io/badge/Next.js-16+-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-cyan?style=for-the-badge&logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-ORM-darkblue?style=for-the-badge&logo=prisma)
![Multi-Language](https://img.shields.io/badge/i18n-EN%20|%20FR%20|%20NL-green?style=for-the-badge)

---

## 🌍 Multi-Language Support

SosoLobi is fully internationalized with support for:
- 🇬🇧 **English** (EN)
- 🇫🇷 **French** (FR)
- 🇳🇱 **Dutch** (NL)

All pages, components, and WhatsApp order messages are translated. Users can switch languages using the flag selector in the header.

---

## 🎨 Brand Colors

- **Primary Red:** `#CC0000`
- **Deep Black:** `#111111`
- **Pure White:** `#FFFFFF`
- **Accent Red:** `#E63333`

---

## ✨ Features

### 👨‍🍳 For Customers

- 🌍 **Multi-language support** (English, French, Dutch)
- ✅ Browse menu by category (Starters, Mains, Drinks, Desserts)
- 🔍 Search and filter meals
- 🛒 Add items to cart with quantity control
- 📱 **WhatsApp order integration** - Place orders directly via WhatsApp
- 📦 Real-time order tracking (Pending → Preparing → Ready → Delivered)
- 📜 View order history
- 💶 Pricing in Euros

### 👔 For Managers (Admin)

- 📊 Dashboard with statistics (revenue, orders, popular items)
- ➕ Add new menu items with image upload
- ✏️ Edit existing menu items
- 🗑️ Remove items from menu
- 🔄 Toggle item availability (in stock / out of stock)
- 📋 View and manage all orders
- 🚀 Update order status in real-time
- 🌐 Multi-language content management

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16+ (App Router), React 18, TypeScript |
| **Styling** | Tailwind CSS 3, Custom Design System |
| **Internationalization** | next-intl (EN, FR, NL) |
| **Authentication** | NextAuth.js with JWT |
| **Database** | PostgreSQL (Production) / SQLite (Development) |
| **ORM** | Prisma |
| **State Management** | Zustand (Cart) |
| **Image Uploads** | UploadThing / Cloudinary |
| **Icons** | Lucide React |
| **Notifications** | React Hot Toast |
| **Order Integration** | WhatsApp Business API |

---

## 📚 Documentation

Complete guides for production deployment:

- 🚀 **[PRODUCTION-READY.md](./PRODUCTION-READY.md)** - Quick overview and getting started
- 📖 **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Complete deployment guide for Vercel, Netlify, Railway, and self-hosted
- ✅ **[PRODUCTION-CHECKLIST.md](./PRODUCTION-CHECKLIST.md)** - Printable checklist for launch
- 🔐 **[ENVIRONMENT-SETUP.md](./ENVIRONMENT-SETUP.md)** - Detailed environment variable guide
- 🗄️ **[DATABASE-MIGRATION.md](./DATABASE-MIGRATION.md)** - SQLite to PostgreSQL migration guide

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- pnpm, npm or yarn package manager
- PostgreSQL database (for production) or SQLite (for local development)

### Installation

1. **Clone the repository**

```bash
cd sosolobi
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Setup environment variables**

Create a `.env` file in the root directory (see [ENVIRONMENT-SETUP.md](./ENVIRONMENT-SETUP.md) for detailed guide):

```env
# Database (SQLite for development)
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-generate-with-openssl-rand-base64-32"

# WhatsApp Configuration
NEXT_PUBLIC_WHATSAPP_PHONE="212665918441"

# UploadThing (Optional - for image uploads)
UPLOADTHING_SECRET=""
UPLOADTHING_APP_ID=""
```

To generate a secure `NEXTAUTH_SECRET`:

```bash
openssl rand -base64 32
```

4. **Setup the database**

```bash
# Generate Prisma Client
pnpm prisma generate

# Run migrations
pnpm prisma migrate dev --name init

# (Optional) Seed the database with sample data
pnpm run seed
```

5. **Start the development server**

```bash
pnpm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app!

---

## 🌐 Language Support

Access the application in different languages:

- English: `http://localhost:3000/en`
- French: `http://localhost:3000/fr`
- Dutch: `http://localhost:3000/nl`

The root URL (`/`) automatically redirects to `/en` by default.

---

## 🗄️ Database Schema

### Models

#### User
- `id`: Unique identifier
- `name`: User's full name
- `email`: Email (unique)
- `password`: Hashed password
- `role`: `CUSTOMER` or `MANAGER`
- `orders`: Relation to orders

#### MenuItem
- `id`: Unique identifier
- `name`: Item name
- `description`: Item description
- `price`: Price (float)
- `category`: Category (starters, mains, drinks, desserts)
- `imageUrl`: Image URL
- `isAvailable`: Boolean (in stock)

#### Order
- `id`: Unique identifier
- `userId`: User reference
- `items`: Order items (relation)
- `totalPrice`: Total price
- `status`: `PENDING`, `PREPARING`, `READY`, `DELIVERED`, `CANCELLED`
- `deliveryAddress`: Delivery address string

#### OrderItem
- `id`: Unique identifier
- `orderId`: Order reference
- `menuItemId`: Menu item reference
- `quantity`: Quantity ordered
- `unitPrice`: Price at time of order

---

## 📁 Project Structure

```
sosolobi/
├── app/
│   ├── [locale]/            # Internationalized routes
│   │   ├── auth/           # Auth pages (login, register)
│   │   ├── cart/           # Shopping cart page
│   │   ├── checkout/       # Checkout page
│   │   ├── dashboard/      # Manager dashboard
│   │   │   ├── menu/      # Menu management
│   │   │   └── orders/    # Order management
│   │   ├── menu/           # Customer menu page
│   │   ├── orders/         # Order tracking pages
│   │   ├── layout.tsx      # Locale-specific layout
│   │   └── page.tsx        # Home page
│   ├── api/                 # API Routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── menu/           # Menu CRUD endpoints
│   │   ├── orders/         # Orders endpoints
│   │   └── admin/          # Admin-only endpoints
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Root redirect
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── header.tsx          # Navigation header
│   ├── footer.tsx          # Footer
│   ├── language-switcher.tsx # Language selector
│   ├── menu-item-card.tsx  # Menu item card
│   └── providers.tsx       # Context providers
├── lib/
│   ├── auth.ts             # Auth configuration
│   ├── prisma.ts           # Prisma client
│   ├── whatsapp.ts         # WhatsApp integration
│   └── utils.ts            # Utility functions
├── messages/
│   ├── en.json             # English translations
│   ├── fr.json             # French translations
│   └── nl.json             # Dutch translations
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Database seeder
├── store/
│   └── cart.ts             # Zustand cart store
├── types/
│   └── next-auth.d.ts      # NextAuth type definitions
├── i18n.ts                 # i18n configuration
├── middleware.ts           # Next.js middleware (locale routing)
└── package.json
```

---

## 👤 User Roles & Test Accounts

### Create a Manager Account

After setting up the database, you can create a manager account by registering normally and then manually updating the role in the database:

```bash
npx prisma studio
```

Navigate to the `User` model, find your user, and change `role` from `CUSTOMER` to `MANAGER`.

---

## 🔐 Authentication Flow

1. **Registration:** Users create an account with name, email, and password
2. **Login:** JWT-based authentication via NextAuth.js
3. **Protected Routes:** Dashboard routes are protected and require `MANAGER` role
4. **Session Management:** Persistent sessions with HTTP-only cookies

---

## 🛒 Cart Management

The cart uses **Zustand** with **localStorage persistence**:

- Add items with automatic quantity increment
- Update quantities (increment/decrement)
- Remove items
- Persistent across page reloads
- Real-time cart count in header

---

## 📸 Image Upload Integration

### Option 1: UploadThing (Recommended)

1. Sign up at [uploadthing.com](https://uploadthing.com)
2. Create a new app
3. Add credentials to `.env`
4. Images are automatically optimized

### Option 2: Direct URLs

Use direct image URLs from any CDN or image hosting service (Cloudinary, Imgur, etc.)

---

## 🚢 Deployment

### Quick Start

For detailed deployment instructions, see **[DEPLOYMENT.md](./DEPLOYMENT.md)**

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables (see [ENVIRONMENT-SETUP.md](./ENVIRONMENT-SETUP.md))
4. Update `prisma/schema.prisma` to use PostgreSQL
5. Deploy!

### Database Options

Choose a managed PostgreSQL service for production:
- [Vercel Postgres](https://vercel.com/storage/postgres) (Integrated with Vercel)
- [Supabase](https://supabase.com) (Recommended - includes free tier)
- [Neon](https://neon.tech) (Serverless PostgreSQL)
- [Railway](https://railway.app) (Easy deployment)

See **[DATABASE-MIGRATION.md](./DATABASE-MIGRATION.md)** for migration guide.

### Production Checklist

Before going live, review **[PRODUCTION-CHECKLIST.md](./PRODUCTION-CHECKLIST.md)** to ensure:
- ✅ All environment variables configured
- ✅ Database migrated to PostgreSQL
- ✅ NEXTAUTH_SECRET is unique for production
- ✅ WhatsApp number is correct
- ✅ Multi-language support tested
- ✅ SSL certificate active

---

## 🎯 Key Pages

All pages support multi-language routing with `/[locale]` prefix (en, fr, nl):

| Page | Route | Description |
|------|-------|-------------|
| Home | `/en`, `/fr`, `/nl` | Hero section, features, categories |
| Menu | `/[locale]/menu` | Browse all menu items |
| Cart | `/[locale]/cart` | View cart and proceed to checkout |
| Checkout | `/[locale]/checkout` | Enter delivery info and place order via WhatsApp |
| Orders | `/[locale]/orders` | View customer order history |
| Order Details | `/[locale]/orders/[id]` | Track order status |
| Login | `/[locale]/auth/login` | Manager authentication |
| Dashboard | `/[locale]/dashboard` | Manager stats overview |
| Menu Manager | `/[locale]/dashboard/menu` | CRUD operations for menu items |
| Order Manager | `/[locale]/dashboard/orders` | View and update all orders |

---

## 🎨 UI/UX Highlights

- � **Multi-Language:** Complete i18n support with English, French, and Dutch
- 🎯 **Premium Design:** Bold serif headings, clean sans-serif body text
- 🎨 **Brand Consistency:** SosoLobi red (#CC0000) used throughout
- 📱 **Fully Responsive:** Mobile-first design
- ⚡ **Fast Loading:** Optimized images with Next.js Image component
- 🔔 **Toast Notifications:** Real-time feedback for all actions
- 📱 **WhatsApp Integration:** Seamless order placement via WhatsApp
- 🎨 **Flag Selector:** Easy language switching with 🇬🇧 🇫🇷 🇳🇱
- 🎭 **Smooth Animations:** Hover effects, transitions, skeleton loaders
- ♿ **Accessible:** Semantic HTML, proper ARIA labels

---

## 🔧 Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start            # Start production server

# Database
npx prisma studio    # Open Prisma Studio (database GUI)
npx prisma migrate dev  # Run migrations
npx prisma generate  # Generate Prisma Client

# Linting
npm run lint         # Run ESLint
```

---

## 📝 API Routes

### Public Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth handlers
- `GET /api/menu` - Get available menu items

### Authenticated Routes
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get order details

### Manager-Only Routes
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/menu` - Get all menu items
- `POST /api/admin/menu` - Create menu item
- `PATCH /api/admin/menu/[id]` - Update menu item
- `DELETE /api/admin/menu/[id]` - Delete menu item
- `GET /api/admin/orders` - Get all orders
- `PATCH /api/orders/[id]` - Update order status

---

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Design inspired by [Glovo](https://glovoapp.com)
- Built with [Next.js](https://nextjs.org)
- UI components with [Tailwind CSS](https://tailwindcss.com)
- Icons from [Lucide](https://lucide.dev)

---

**Made with ❤️ for SosoLobi**

Enjoy authentic Surinamese cuisine! 🍛
