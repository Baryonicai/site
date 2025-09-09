# Baryonic AI — Website

A ready-to-deploy Next.js 14 + Tailwind site for **baryonicai.com**.

## Quick start
1. **Install**: `npm i`
2. **Dev**: `npm run dev` → open http://localhost:3000
3. **Build**: `npm run build` then `npm start`

## Contact form (email)
- Easiest: use **Resend** (free tier). Add to `.env.local`:
```
RESEND_API_KEY=your_resend_key
CONTACT_TO_EMAIL=you@baryonicai.com
CONTACT_FROM_EMAIL=bot@baryonicai.com
```
- If `RESEND_API_KEY` is missing, submissions are logged to the server console.

## Deploy to Vercel
1. Push this folder to GitHub.
2. Import the repo on https://vercel.com/new → Framework: **Next.js**.
3. Add env vars from `.env.example` in Vercel Project Settings → Environment Variables.
4. Deploy.

## Connect your GoDaddy domain
- In Vercel → Settings → **Domains** → Add `baryonicai.com`.
- Choose "Use External DNS".
- Vercel will show the required **A** and **CNAME** records.
- In **GoDaddy** DNS, add/update those records. Propagation may take up to an hour.

## Customize
- Edit copy in `app/*/page.tsx`
- Replace `public/brand.svg` with your logo.
- Colors → `tailwind.config.ts` or CSS variables in `styles/globals.css`.
