# Mindtific Website Deployment Guide

## Quick Deployment Checklist

### 1. Build the Project Locally
```bash
npm run build
# or
pnpm run build
```

### 2. Create Upload Package

#### Option A: Direct FTP Upload (Recommended)
1. Connect to Bluehost FTP
2. Navigate to `public_html`
3. Upload ALL contents of the `dist` folder (not the folder itself)
4. Upload the `.htaccess` file to `public_html`

#### Option B: Zip Upload via cPanel
1. Go to your `dist` folder
2. Select all files inside
3. Create zip: `mindtific-website.zip`
4. Upload via cPanel File Manager
5. Extract in `public_html`
6. Upload `.htaccess` separately

### 3. Bluehost File Structure

After upload, your `public_html` should look like:

```
public_html/
├── .htaccess (from this project)
├── index.html (from dist folder)
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [other files]
└── blog/ (WordPress - Bluehost will move this)
    ├── wp-admin/
    ├── wp-content/
    ├── wp-includes/
    └── index.php
```

### 4. WordPress Migration (Ask Bluehost Support)

Send this message to Bluehost:

```
Subject: Please Move WordPress from Root to /blog Subdirectory

Hi Bluehost Support,

I need to move my existing WordPress installation to a subdirectory:

FROM: public_html/ (root)
TO: public_html/blog/

Please:
1. Move all WordPress files to /blog
2. Update WordPress database URLs from example.com to example.com/blog
3. Update .htaccess in /blog for WordPress permalinks
4. Ensure my new React app at root (/) doesn't conflict with WordPress at /blog

Current domain: [YOUR DOMAIN]

Thank you!
```

### 5. After Bluehost Moves WordPress

1. Go to WordPress Admin: `yourdomain.com/blog/wp-admin`
2. Login
3. Go to Settings → General
4. Update both URLs to: `https://yourdomain.com/blog`
5. Save changes

### 6. Test Everything

- [ ] Visit `yourdomain.com` - should show Mindtific React app
- [ ] Navigate to all pages (Home, Methodology, Tech, Manifesto)
- [ ] Visit `yourdomain.com/blog` - should show WordPress
- [ ] Test WordPress admin at `yourdomain.com/blog/wp-admin`
- [ ] Test all WordPress pages and posts

## Files to Upload

### From `dist` folder (after build):
- `index.html`
- `assets/` (entire folder)
- Any other files generated in dist

### From project root:
- `.htaccess`

## Common Issues & Solutions

### Issue: React Router pages show 404
**Solution:** Make sure `.htaccess` is uploaded and mod_rewrite is enabled

### Issue: WordPress shows 404 or broken links
**Solution:** 
1. Check WordPress URLs in Settings → General
2. Update .htaccess in /blog folder
3. May need to regenerate WordPress permalinks

### Issue: CSS/JS not loading
**Solution:** Check that `assets` folder uploaded correctly with all files

## File Sizes Reference

- **Transfer size (gzipped):** ~400-600 KB
- **On disk:** ~2-4 MB
- **Upload time:** 1-3 minutes on average connection

## FTP Credentials

Get these from Bluehost cPanel:
- **Host:** ftp.yourdomain.com or provided by Bluehost
- **Username:** Your cPanel username
- **Password:** Your cPanel password
- **Port:** 21 (standard FTP) or 22 (SFTP - more secure)

**Recommended FTP Client:** FileZilla (free)

## Need Help?

### Bluehost Support
- Chat: Available in cPanel
- Phone: Check your Bluehost account
- Ticket: Through Bluehost portal

### What to Tell Them
"I need to deploy a React application to my root domain and move WordPress to /blog subdirectory"

---

**Last Updated:** February 2026
**Project:** Mindtific Landing Page
