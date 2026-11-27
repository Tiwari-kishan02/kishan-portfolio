# Deployment Guide: kishantech.me on Vercel

This guide provides step-by-step, beginner-friendly instructions to deploy your portfolio website to **Vercel** and connect your custom domain **`https://kishantech.me`** and **`https://www.kishantech.me`**, along with configuring DNS for your application subdomains (`aegis.`, `safety.`, and `chitti.`).

---

## 1. Prerequisites

Before starting, ensure you have:
1. A **GitHub account** where your repository is hosted.
2. A **Vercel account** (sign up for free at [vercel.com](https://vercel.com) using your GitHub account).
3. Access to your domain registrar's DNS management console (e.g., Namecheap, GoDaddy, Hostinger, Cloudflare).

---

## 2. Push Your Latest Code to GitHub

Open Windows PowerShell in your project root and push all committed changes:

```powershell
# Verify git status
git status

# Add and commit all changes
git add .
git commit -m "feat: align resume content, learning journey tabs, deploy readiness"

# Push to your main branch
git push origin main
```

---

## 3. Import Project into Vercel

1. Log in to your [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **"Add New..."** → **"Project"**.
3. Under **"Import Git Repository"**, find and select your portfolio repository (`kishan-portfolio`).
4. In the **Configure Project** screen:
   - **Project Name**: `kishan-portfolio` (or `kishantech`)
   - **Framework Preset**: **Next.js** (automatically detected)
   - **Root Directory**: Click **Edit** and select **`frontend`** (🚨 **Critical**: This repository is a monorepo, so Vercel must build from `/frontend`).
5. **Environment Variables**:
   Expand the **Environment Variables** section and add:
   - `NEXT_PUBLIC_SITE_URL` = `https://kishantech.me`
   - *(Optional)* `NEXT_PUBLIC_API_URL` = `https://api.kishantech.me` (Leave unset or point to your deployed FastAPI backend; the site runs with complete offline static fallback when unset).
6. Click **"Deploy"**.
7. Wait 1–2 minutes while Vercel builds and publishes your site. When finished, you will receive a preview URL (e.g., `kishan-portfolio-xxx.vercel.app`).

---

## 4. Connect Your Custom Domain (`kishantech.me`)

1. In your Vercel project dashboard, navigate to **Settings** → **Domains**.
2. In the input box, enter **`kishantech.me`** and click **"Add"**.
3. Vercel will recommend adding both:
   - `kishantech.me`
   - `www.kishantech.me` (redirecting to `kishantech.me`)
4. Select the recommended option to add both domains.

---

## 5. Configure DNS Records at Your Domain Registrar

Log in to the DNS Management / Zone Editor panel where you bought `kishantech.me`. Add or update the following DNS records:

### Core Domain Records

| Type | Name / Host | Value / Target | TTL | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **A** | `@` (or blank) | `76.76.21.21` | Auto / 3600 | Points apex domain to Vercel global edge network |
| **CNAME** | `www` | `cname.vercel-dns.com.` | Auto / 3600 | Directs www traffic to Vercel (redirects to apex) |

> **Note**: If your registrar has default placeholder A or CNAME records for `@` or `www` (such as parking pages), delete them so they don't conflict with Vercel's records.

---

## 6. Project Subdomains DNS Configuration

Your portfolio features live links to your individual application subdomains. Configure these in the same DNS zone editor:

| Subdomain | Record Type | Name / Host | Target Value | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `aegis.kishantech.me` | **CNAME** | `aegis` | `<your-aegis-host>` | e.g., Render, Railway, AWS EC2, or Vercel deployment |
| `safety.kishantech.me` | **CNAME** | `safety` | `<your-safety-host>` | Points to your SafetyNet+ Flask deployment |
| `chitti.kishantech.me` | **CNAME** | `chitti` | `<your-chitti-host>` | Points to your Chitti FastAPI microservice on AWS |

*(If a subdomain project is hosted on an EC2 instance directly without a CDN, use an **A** record pointing to the EC2 Elastic IP address instead).*

---

## 7. SSL Certificate Issuance & Verification

1. Return to **Settings** → **Domains** in your Vercel dashboard.
2. Vercel will continuously check for DNS propagation.
3. Once the DNS records resolve, Vercel automatically issues and provisions a free, auto-renewing **Let's Encrypt SSL/TLS certificate**.
4. Both `https://kishantech.me` and `https://www.kishantech.me` will show a green checkmark: **"Valid Configuration"**.

---

## 8. Verification Checklist

Test your live deployment across these URLs:
- [ ] Visit `https://kishantech.me/?intro=1`: Cinematic intro sequence plays smoothly with Web Audio effects.
- [ ] Visit `https://www.kishantech.me`: Automatically and permanently redirects (HTTP 308/301) to `https://kishantech.me`.
- [ ] Check `https://kishantech.me/sitemap.xml`: Generates valid XML listing all routes and project slugs.
- [ ] Check `https://kishantech.me/robots.txt`: Returns proper crawler directives referencing your sitemap.
- [ ] Social Preview: Share `https://kishantech.me` on WhatsApp, LinkedIn, or Twitter; verify the dynamic Open Graph card displays "Kishan Tiwari | Aspiring Full-Stack Software Engineer".
- [ ] Projects Section: Verify that all 5 projects render, filters work, and detail pages load.
- [ ] Learning Journey: Test toggling between **"DSA in C++"** and **"Cloud & DevOps"** tabs.
- [ ] Resume Download: Click "Download CV"; verify that if `Kishan_Tiwari_CV.pdf` is not yet uploaded, a friendly modal appears guiding the visitor to contact you.

---

## 9. Troubleshooting Common Issues

### Issue: "Domain Not Configured" or "Invalid Configuration" in Vercel
- **Cause**: DNS changes can take anywhere from a few minutes up to 24–48 hours to propagate worldwide (usually under 15 minutes).
- **Fix**: Check propagation using [dnschecker.org](https://dnschecker.org/#A/kishantech.me). Ensure there are no conflicting A records on `@`.

### Issue: Build Failed: "Cannot find module"
- **Cause**: Root Directory was not set to `frontend` in Vercel settings.
- **Fix**: Go to **Settings** → **General** in Vercel, change **Root Directory** to `frontend`, and trigger a redeploy.

### Issue: Audio Doesn't Play on Initial Load
- **Cause**: Browser autoplay policies block sound before user interaction.
- **Fix**: Our intro deliberately requires the visitor to tap `[ TAP TO AWAKEN ]` to initialize the Web Audio API context.

### Issue: Updating Resume PDF
- Place your finalized PDF directly at `frontend/public/Kishan_Tiwari_CV.pdf`.
- Commit and push to GitHub (`git add frontend/public/Kishan_Tiwari_CV.pdf && git commit -m "docs: add resume PDF" && git push`). Vercel will automatically trigger a zero-downtime deployment.
