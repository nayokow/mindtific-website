# Mindtific - Simple Deployment Guide

## 5-Step Deployment (30 minutes total)

### ✅ Step 1: Backup WordPress Content (5 min)
1. Log into your current WordPress: `yourdomain.com/wp-admin`
2. Go to **Tools → Export**
3. Select **All content**
4. Click **Download Export File**
5. Save the XML file somewhere safe

**Why:** This saves all your blog posts, pages, and content. Your themes/plugins won't transfer, but your content will.

---

### ✅ Step 2: Clean Slate on Bluehost (5 min)
1. Log into **Bluehost cPanel**
2. Open **File Manager**
3. Navigate to `public_html`
4. Select **all files and folders**
5. Click **Delete**
6. Confirm deletion

**Result:** Empty `public_html` folder, ready for fresh start.

---

### ✅ Step 3: Build & Upload Mindtific Site (10 min)

#### Build on Your Computer:
```bash
npm run build
```

This creates a `dist` folder with your website files.

#### Upload to Bluehost:
**Option A - cPanel File Manager (recommended):**
1. Open cPanel **File Manager**
2. Navigate to `public_html`
3. Click **Upload**
4. Drag ALL files from your `dist` folder
5. Also upload `.htaccess` from your project root
6. Wait for upload to complete

**Option B - FTP (if you prefer):**
1. Connect to Bluehost FTP
2. Navigate to `public_html`
3. Upload all `dist` contents
4. Upload `.htaccess`

**Your site is now live at yourdomain.com** ✨

---

### ✅ Step 4: Install WordPress in /blog (5 min)

1. Go back to **Bluehost cPanel**
2. Find **"WordPress"** or **"My Sites"** icon
3. Click **Install WordPress**
4. Fill in the form:
   - **Domain:** yourdomain.com
   - **Directory:** `blog` ← IMPORTANT! Type "blog" here
   - **Site Title:** Your Blog Name
   - **Admin User:** Choose username
   - **Admin Password:** Choose password
   - **Admin Email:** Your email
5. Click **Install**
6. Wait 2-3 minutes

**WordPress is now at yourdomain.com/blog** ✨

---

### ✅ Step 5: Import Your Old Content (5 min)

1. Go to `yourdomain.com/blog/wp-admin`
2. Login with credentials from Step 4
3. Go to **Tools → Import**
4. Click **WordPress** → Install importer → Run importer
5. Upload the XML file from Step 1
6. Click **Upload file and import**
7. When asked about authors, choose **assign to existing user** or **create new**
8. Check **"Download and import file attachments"**
9. Click **Submit**

**Your blog content is restored!** ✨

---

## 🎯 Final Checklist

After everything is done, test:

- [ ] Visit `yourdomain.com` → Should show Mindtific site
- [ ] Click "Methodology" → Should work
- [ ] Click "Technology" → Should work  
- [ ] Click "Manifesto" → Should work
- [ ] Visit `yourdomain.com/blog` → Should show WordPress
- [ ] Login to `yourdomain.com/blog/wp-admin` → Should work
- [ ] Check your blog posts imported correctly

---

## 📦 What You're Uploading

From your project **after** running `npm run build`:

### From `dist` folder:
- `index.html`
- `assets/` folder (with all JS/CSS files)
- Any other generated files

### From project root:
- `.htaccess`

**Total upload size:** ~2-4 MB (takes 1-3 minutes)

---

## ❓ Troubleshooting

### React Router pages show 404
**Fix:** Make sure `.htaccess` file is uploaded to `public_html`

### WordPress shows 404
**Fix:** 
1. Login to WordPress admin
2. Go to Settings → Permalinks
3. Click "Save Changes" (this regenerates permalinks)

### CSS not loading
**Fix:** Check that the entire `assets` folder uploaded correctly

---

## 💡 Why This is Better Than Moving WordPress

**Old complicated way:** Move WordPress files, update database, fix paths  
**New simple way:** Delete, upload, fresh install  

Benefits:
- ✅ Clean WordPress install (no old junk)
- ✅ No database migration issues
- ✅ No broken paths to fix
- ✅ Takes 30 minutes instead of hours
- ✅ Easy to understand

---

## 🆘 Need Help?

**Bluehost Support:**
- Live chat in cPanel
- Or just ask them: "I need help installing WordPress in a subdirectory called /blog"

**What to tell them:**
"I uploaded a static website to my root domain and want to install WordPress in the /blog subdirectory"

---

**That's it! Much simpler than the complicated migration approach.**
