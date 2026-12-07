# R Group Global Trade: website

**INDIA TO THE WORLD.** One-page site for the import, export, sourcing and distribution division of R GROUP OF COMPANIES, Goa.

Next.js 15 (App Router, TypeScript) · Tailwind CSS 4 · three.js with React Three Fiber and drei · GSAP + ScrollTrigger · Lenis · React Hook Form + Zod.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` to send form emails. Without `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL`, dev logs enquiries to the console and production answers 503 with a "use WhatsApp or email" message.

## Where things are

| Path | What |
|---|---|
| `app/page.tsx` | Section order; map geometry is computed here on the server |
| `components/sections/` | Hero, TrustStrip, About, Divisions, Catalogue, Services, Process, Markets, Enquiry, Contact, Footer |
| `components/three/` | Hero diorama (`TradeScene`, `Ship`, `Plane`, `Truck`, `Train`, `Cargo`, `Globe`, `Port`, `Water`), division models, contact container |
| `components/ui/` | `MagneticButton`, `Cursor`, `FloatingInput`, `MotionRoot` (Lenis + section entrances + opening wipe) |
| `lib/site.ts` | **All content**: contact details, divisions, catalogue, markets, steps |
| `lib/schema.ts` | Zod schemas shared by the forms and `/api/enquiry` |
| `lib/geo.ts` | Server-only map geometry from Natural Earth (`world-atlas`) |
| `public/img/hero-static.png` | Static hero for `prefers-reduced-motion` |

## Before launch (spec §8)

- Replace every `CONFIRM` value in `lib/site.ts` (email, phone, WhatsApp number, R GROUP link) and test each link.
- Confirm the sample catalogue (names, specs, packaging) with each division; MOQs read "On request" until then.
- Add real product photos and the About video or photo; the drawn India map is a stand-in.
- Set the Resend env vars (and Airtable, if wanted), then send one test of each form.

## Deviations from the spec

- **No Rapier physics.** Cartons are dragged on a plane and snap to the truck or ship. Same feel, no WASM download, keeps the mobile Lighthouse target in reach.
- **No GLB/KTX2 files.** Every model is built from primitives in code (a few KB), marked illustrative.
- **Flat map, not a 3D globe, for Markets** (the spec allows either); the hero already has the globe.
- **No Framer Motion.** GSAP covers every UI motion, so one animation library ships instead of two.
