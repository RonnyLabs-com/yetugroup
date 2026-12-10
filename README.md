# Yetu Group website

The website for **Yetu Group**, the Nairobi-based parent company of the Yetu businesses
(YetuLabs, YetuFinance, YetuCommerce, YetuMobility, YetuProperties, YetuMedia, YetuTravel
and YetuVentures). Live domain: **yetugroup.com**.

Built with [Next.js](https://nextjs.org) (App Router), React and TypeScript.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: live day-cycle hero, businesses, Africa network story |
| `/about` | Story, values, group structure (parent → companies → products), founder |
| `/businesses` | All eight companies as a pinned scroll story, plus how they connect |
| `/businesses/[slug]` | One page per company (e.g. `/businesses/yetumobility`) |
| `/innovation` | YetuLabs: focus areas, products, how we build |
| `/impact` | Impact themes, global goals, commitments |
| `/careers` | Why Yetu, teams, hiring process, jobs board, talent community |
| `/contact` | Contact topics, form, Nairobi map, FAQs |

## Editing content

- **Companies, their products, logos and offers:** `lib/businesses.ts`
- **Company names, icons and taglines:** `lib/content.tsx`
- **Open roles:** `lib/jobs.ts` (empty list = "no open roles" message)
- **Brand logos:** `public/brand/` (source SVG/PNG files in `brand/`)

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Build for production with `npm run build`.
