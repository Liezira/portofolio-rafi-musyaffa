# Rafi Musyaffa Ahmad — Portfolio

Personal portfolio site built as a single optimized HTML file.

---

## 🚀 Deploy in under 3 minutes

### Option A — Netlify (Recommended, Free)
1. Go to [netlify.com](https://netlify.com) → Sign up / Log in
2. Drag-and-drop the entire **portfolio-rafi** folder onto the Netlify dashboard
3. Done — you'll get a live URL like `https://rafi-portfolio.netlify.app`
4. Optional: Go to **Domain settings** → Add custom domain (e.g. `rafimusyaffa.dev`)

### Option B — Vercel (Free)
1. Go to [vercel.com](https://vercel.com) → Sign up / Log in
2. Click **New Project** → **Import Git Repository** or **Deploy from CLI**
3. If via CLI:
   ```bash
   npm i -g vercel
   cd portfolio-rafi
   vercel
   ```
4. Done — you'll get a live URL like `https://rafi-portfolio.vercel.app`

### Option C — GitHub Pages (Free)
1. Create a new GitHub repo named `rafimusyaffa.github.io` (or any name)
2. Upload all files from this folder to the repo
3. Go to **Settings** → **Pages** → Source: **Deploy from branch** → `main` → `/ (root)`
4. Your site will be live at `https://rafimusyaffa.github.io`

---

## 📁 File Structure

```
portfolio-rafi/
├── index.html      ← Main portfolio (all CSS & JS inline)
├── robots.txt      ← Search engine crawl rules
├── sitemap.xml     ← SEO sitemap
├── manifest.json   ← PWA web app manifest
├── netlify.toml    ← Netlify config + security headers
├── vercel.json     ← Vercel config + security headers
└── README.md       ← This file
```

---

## ✏️ Customization

### Update your domain in sitemap.xml & netlify.toml
Search for `rafimusyaffa.dev` and replace with your actual domain.

### Update the canonical URL
In `index.html`, find this line and update:
```html
<link rel="canonical" href="https://rafimusyaffa.dev/">
```

### Update Open Graph image
Replace the `og:image` meta tag URL with a real screenshot of your site:
```html
<meta property="og:image" content="https://yourdomain.com/og-image.png">
```
Recommended size: **1200 × 630px**. Use [og-image-gen.com](https://og-image-gen.com) or take a screenshot.

### Update sitemap lastmod date
In `sitemap.xml`, change `<lastmod>` to today's date whenever you update the site.

---

## 🔒 Security Headers Included
- `X-Frame-Options: SAMEORIGIN` — clickjacking protection
- `X-Content-Type-Options: nosniff` — MIME sniffing protection
- `X-XSS-Protection` — XSS filter
- `Strict-Transport-Security` — forces HTTPS
- `Referrer-Policy` — controls referrer leakage
- `Content-Security-Policy` — limits resource origins

---

## ✅ Production Checklist

- [ ] Replace `rafimusyaffa.dev` with your actual domain everywhere
- [ ] Upload a real `og-image.png` (1200×630px) for social sharing previews
- [ ] Add Google Analytics (optional): paste GA snippet before `</body>`
- [ ] Verify site at [Google Search Console](https://search.google.com/search-console)
- [ ] Test performance at [PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] Check accessibility at [WAVE](https://wave.webaim.org/)

---

Built with ❤️ by Rafi Musyaffa Ahmad
