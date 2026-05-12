# 📸 Image Upload Setup Guide

This guide explains how to set up the image upload functionality for menu items using UploadThing.

## 🎯 What Was Implemented

The menu management dashboard now includes a drag-and-drop image upload feature instead of manual URL entry:

### Features:
- ✅ Drag-and-drop file upload
- ✅ Click to browse files
- ✅ Image preview before submission
- ✅ File validation (type & size)
- ✅ Loading state during upload
- ✅ Remove/replace uploaded images
- ✅ Maximum 4MB per image
- ✅ Supported formats: PNG, JPG, GIF, WebP

## 🔧 Setup Steps

### 1. Create UploadThing Account

1. Visit [uploadthing.com](https://uploadthing.com)
2. Sign up for a free account (supports up to 2GB storage)
3. Create a new application
4. Copy your API keys

### 2. Add Environment Variables

Add these variables to your `.env` file (and `.env.vercel` for production):

```bash
# UploadThing Configuration
UPLOADTHING_SECRET="sk_live_xxxxxxxxxxxxx"
UPLOADTHING_APP_ID="xxxxxxxxxxxxx"
```

**Where to find these:**
- Log in to [uploadthing.com](https://uploadthing.com/dashboard)
- Go to your application dashboard
- Click "API Keys" in the sidebar
- Copy both values

### 3. Deploy to Vercel (Production)

If you're using Vercel, add the environment variables:

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add both variables:
   - `UPLOADTHING_SECRET`
   - `UPLOADTHING_APP_ID`
4. Redeploy your application

## 📁 Files Created/Modified

### New Files:
- `app/api/uploadthing/core.ts` - UploadThing configuration
- `app/api/uploadthing/route.ts` - Upload API route
- `lib/uploadthing.ts` - Client utilities

### Modified Files:
- `app/[locale]/dashboard/menu/page.tsx` - Added file upload UI

## 🧪 Testing the Upload Feature

### Local Development:

1. Start your development server:
   ```bash
   pnpm dev
   ```

2. Log in as manager:
   - Email: `manager@sosol-obi.ma`
   - Password: `manager123`

3. Navigate to **Dashboard** → **Menu Management**

4. Click **"Add New Item"**

5. Test the upload:
   - Click the upload area or drag an image
   - Verify the preview appears
   - Complete the form and submit
   - Check that the item appears with the uploaded image

### Production:

1. Deploy to Vercel with environment variables set
2. Test the same flow on your live site
3. Verify images are accessible at `https://utfs.io/f/...`

## 🎨 How It Works

### Upload Flow:

1. **User clicks upload area** → File input triggers
2. **File selected** → Validation runs (type, size)
3. **Upload starts** → Loading spinner shows
4. **Upload completes** → Image URL saved to form
5. **Preview shows** → User can remove/replace
6. **Form submits** → URL saved to database

### Image Storage:

- Images are stored on UploadThing's CDN
- URLs follow pattern: `https://utfs.io/f/xxxxxxxxxx`
- Images are globally accessible (public)
- No bandwidth limits on free tier
- Automatic image optimization

## 🔒 Security

### Current Implementation:
- File type validation (images only)
- File size limit (4MB maximum)
- Manager role required for upload access

### Optional Enhancements:
To add authentication to the upload endpoint, modify `app/api/uploadthing/core.ts`:

```typescript
.middleware(async ({ req }) => {
  // Add session check
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== 'MANAGER') {
    throw new Error('Unauthorized')
  }
  
  return { userId: session.user.id }
})
```

## 📊 UploadThing Free Tier Limits

- **Storage:** 2GB
- **Bandwidth:** Unlimited
- **File Size:** Up to 16MB per file (we limited to 4MB)
- **Uploads:** Unlimited

If you need more storage, UploadThing offers paid plans starting at $10/month for 100GB.

## 🐛 Troubleshooting

### "Upload failed" Error:

**Possible causes:**
1. Missing environment variables
2. Invalid API keys
3. Network issues
4. File too large (>4MB)
5. Invalid file type

**Solutions:**
1. Verify `.env` has correct keys
2. Restart development server after adding keys
3. Check browser console for detailed errors
4. Try a smaller image file
5. Ensure file is PNG, JPG, GIF, or WebP

### Images Not Loading:

1. Check that the URL starts with `https://utfs.io/f/`
2. Verify the image is public (should load in browser)
3. Check browser network tab for 404 or 403 errors
4. Ensure UploadThing account is active

### Upload Works Locally But Not in Production:

1. Verify Vercel environment variables are set
2. Check Vercel deployment logs
3. Ensure variables don't have extra spaces
4. Redeploy after adding variables

## 🎯 Next Steps

### Recommended Enhancements:

1. **Image Optimization:**
   ```typescript
   // Add to core.ts
   .onUploadComplete(async ({ file }) => {
     // Trigger image optimization/resizing
     // Store multiple sizes for responsive images
   })
   ```

2. **Better Preview:**
   ```typescript
   // Add cropping tool before upload
   // Show image dimensions
   // Allow format conversion
   ```

3. **Batch Upload:**
   ```typescript
   // Allow multiple images per menu item
   // Create image gallery for items
   ```

4. **Image Management:**
   ```typescript
   // Add image library/reuse
   // Delete unused images
   // Track upload analytics
   ```

## 📚 Additional Resources

- [UploadThing Documentation](https://docs.uploadthing.com)
- [Next.js App Router Integration](https://docs.uploadthing.com/getting-started/appdir)
- [UploadThing React Components](https://docs.uploadthing.com/api-reference/react)

## ✅ Verification Checklist

Before going live with image uploads:

- [ ] UploadThing account created
- [ ] API keys added to `.env`
- [ ] API keys added to Vercel
- [ ] Test upload in local development
- [ ] Test upload in production
- [ ] Verify images load on menu page
- [ ] Test with different file formats
- [ ] Test with large files (should reject >4MB)
- [ ] Test remove/replace functionality
- [ ] Verify uploaded images are public

---

**Need Help?**

If you encounter issues:
1. Check UploadThing dashboard for upload logs
2. Review browser console for errors
3. Check Vercel deployment logs
4. Verify all environment variables are correct
