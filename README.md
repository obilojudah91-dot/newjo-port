# Obilo Judah \u2014 Portfolio

A premium personal portfolio built with Next.js 15 (App Router), TypeScript,
Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Stack

- **Next.js 15** \u2014 App Router, `next/font`, `next/og` for a generated
  favicon and Open Graph image
- **TypeScript** \u2014 strict mode
- **Tailwind CSS** \u2014 custom design tokens in `tailwind.config.ts`
  (`ink`, `paper`, `ivory`, `signal`, `void`, `muted`)
- **Framer Motion** \u2014 scroll reveals, magnetic buttons, page-load
  sequence, testimonial slider, filterable project grid
- **React Hook Form + Zod** \u2014 validated contact form
- **Lucide React** \u2014 icons

## Content

All copy lives in `src/lib/data.ts` \u2014 edit this file to update projects,
tech stack, services, timeline, skills, and testimonials without touching
component code.

**Before shipping:**
1. Replace the placeholder testimonial quotes in `data.ts` (marked with a
   `TODO(Obilo)` comment) with real, written client feedback.
2. Fill in the real GitHub repo links and live-demo URLs for Smart Foods,
   ProofPilot, and Clothify in the `projects` array.
3. Update `site.url` in `data.ts` once you have a domain, so the generated
   sitemap, robots.txt, and Open Graph image point to the right place.

## Contact form

`POST /api/contact` validates submissions with Zod. To actually deliver
emails, set a `RESEND_API_KEY` environment variable (get one at
resend.com and verify a sending domain). Without a key, submissions are
logged server-side and the client still gets a success state \u2014 useful
during development, but wire up Resend before going live.

## Deploying to Vercel

```bash
npm run build
```

Push to GitHub and import the repo at vercel.com/new, or run `vercel` from
the project root. No environment variables are required for the site to
build; `RESEND_API_KEY` is optional but needed for the contact form to
actually send email.

## Lighthouse / performance notes

- Fonts are self-hosted via `next/font` (no layout shift, no external
  request at runtime).
- Images use `next/image`'s AVIF/WebP formats where added \u2014 project
  covers currently use CSS gradients instead of photos so there's nothing
  fake standing in for real screenshots; swap in real project screenshots
  via `next/image` when you have them.
- Respects `prefers-reduced-motion` globally (see `globals.css`).
