# ✅ Production Deployment Checklist

Use this checklist to ensure everything is configured correctly before going live.

## 🔧 Pre-Deployment

### Repository & Code
- [ ] All code committed and pushed to Git
- [ ] `.env` files are in `.gitignore`
- [ ] No sensitive data hardcoded in source
- [ ] Dependencies are up to date (`pnpm update`)
- [ ] Build succeeds locally (`pnpm build`)

### Database
- [ ] PostgreSQL database created
- [ ] `DATABASE_URL` configured
- [ ] Schema provider changed from "sqlite" to "postgresql" in `schema.prisma`
- [ ] Migrations applied (`pnpm prisma migrate deploy`)
- [ ] Seed data imported (`pnpm run seed`)

### Environment Variables
- [ ] `NEXTAUTH_URL` set to production domain (https://yourdomain.com)
- [ ] `NEXTAUTH_SECRET` generated and set (32+ characters)
- [ ] `NEXT_PUBLIC_WHATSAPP_PHONE` configured (format: 212665918441)
- [ ] `DATABASE_URL` configured
- [ ] `NODE_ENV` set to "production"
- [ ] Optional: `UPLOADTHING_SECRET` and `UPLOADTHING_APP_ID` (if using image uploads)

---

## 🚀 Deployment

### Vercel Deployment (Recommended)
- [ ] GitHub repository connected to Vercel
- [ ] All environment variables added in Vercel dashboard
- [ ] Build settings configured (pnpm, Next.js)
- [ ] Initial deployment successful
- [ ] Deployment preview URL works

### Custom Domain (Optional)
- [ ] Domain added in Vercel
- [ ] DNS records configured
- [ ] SSL certificate active
- [ ] `NEXTAUTH_URL` updated to custom domain

---

## 🧪 Post-Deployment Testing

### Basic Functionality
- [ ] Home page loads in all languages (/en, /fr, /nl)
- [ ] Language switcher works (🇬🇧 🇫🇷 🇳🇱)
- [ ] Menu page displays items correctly
- [ ] Cart functionality works
- [ ] Checkout form submits

### Authentication
- [ ] Manager login page loads
- [ ] Can log in with admin credentials
- [ ] Dashboard is accessible after login
- [ ] Session persists across page reloads

### Order Flow
- [ ] Add items to cart
- [ ] Proceed to checkout
- [ ] Fill in customer details
- [ ] Click "Order via WhatsApp"
- [ ] WhatsApp opens with correct message
- [ ] Message includes all order details
- [ ] Message is in correct language (EN/FR/NL)

### Multi-Language Testing
- [ ] English UI displays correctly
- [ ] French UI displays correctly
- [ ] Dutch UI displays correctly
- [ ] URLs have correct locale prefix (/en/, /fr/, /nl/)
- [ ] Language switching maintains current page

### Mobile Testing
- [ ] Home page responsive on mobile
- [ ] Menu browsing works on mobile
- [ ] Cart accessible on mobile
- [ ] Checkout form usable on mobile
- [ ] WhatsApp integration works on mobile

---

## 🔒 Security Verification

### HTTPS & SSL
- [ ] Site served over HTTPS
- [ ] SSL certificate is valid
- [ ] No mixed content warnings
- [ ] HTTP redirects to HTTPS

### Authentication Security
- [ ] `NEXTAUTH_SECRET` is unique and strong
- [ ] Passwords are hashed (bcrypt)
- [ ] Session expiration works
- [ ] Protected routes require login

### Environment Security
- [ ] No `.env` files in Git repository
- [ ] No hardcoded secrets in code
- [ ] Environment variables properly scoped
- [ ] Database credentials secure

### General Security
- [ ] No console.log with sensitive data
- [ ] Error messages don't expose internals
- [ ] Admin endpoints require authentication
- [ ] CORS properly configured

---

## 📊 Monitoring & Maintenance

### Setup
- [ ] Error tracking configured (Sentry, etc.)
- [ ] Uptime monitoring active (UptimeRobot, etc.)
- [ ] Analytics installed (Vercel Analytics, GA)
- [ ] Database monitoring dashboard accessible

### Backups
- [ ] Database backup strategy defined
- [ ] First manual backup created
- [ ] Automatic backups enabled
- [ ] Backup restoration tested

---

## 📋 Content & Data

### Manager Account
- [ ] Admin/manager account created
- [ ] Login credentials documented securely
- [ ] Role permissions verified

### Menu Items
- [ ] Menu items added
- [ ] Prices in Euros (€)
- [ ] Categories assigned
- [ ] Images added (or URLs configured)
- [ ] Availability status set correctly

### Translations
- [ ] All menu items have names in EN/FR/NL
- [ ] Descriptions translated
- [ ] Category names translated
- [ ] UI text verified in all languages

---

## 🎯 Final Checks

### Performance
- [ ] Page load time < 3 seconds
- [ ] Images optimized
- [ ] No console errors
- [ ] Lighthouse score reviewed

### SEO (Optional)
- [ ] Meta tags configured
- [ ] Open Graph images set
- [ ] Sitemap generated
- [ ] robots.txt configured

### Legal & Compliance
- [ ] Privacy policy added (if collecting data)
- [ ] Terms of service added (if needed)
- [ ] Cookie consent (if in EU)
- [ ] Contact information visible

---

## 🎉 Launch Day

- [ ] Final smoke test completed
- [ ] All team members notified
- [ ] WhatsApp number confirmed working
- [ ] Monitoring dashboards open
- [ ] Ready to receive first orders!

---

## 📞 Emergency Contacts

Document these for quick reference:

- **Hosting Platform**: _______________
- **Database Provider**: _______________
- **Support Email**: _______________
- **WhatsApp Number**: _______________
- **Manager Login**: _______________

---

## 🔄 Post-Launch Tasks

### Week 1
- [ ] Monitor error logs daily
- [ ] Check order flow daily
- [ ] Verify WhatsApp messages received
- [ ] Review analytics

### Month 1
- [ ] Update dependencies
- [ ] Review performance metrics
- [ ] Gather user feedback
- [ ] Plan improvements

---

**Date Launched**: _______________
**Deployed By**: _______________
**Production URL**: _______________

**Status**: ⚠️ Not Ready / ✅ Ready for Production
