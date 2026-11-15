# Engineering portfolio

A backend-engineering portfolio built with Next.js (App Router), TypeScript and
Tailwind CSS. Content lives in JSON, components are small and single-purpose,
and every section is a server component except the two places that need the
browser (the glass button's refraction map and the copy-email control).

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (also type-checks)
npm start
```

## Structure

```
src/
├── app/
│   ├── layout.tsx              Root layout, fonts, metadata
│   ├── page.tsx                Landing page composition
│   ├── work/[slug]/page.tsx    Case-study pages, statically generated
│   ├── not-found.tsx
│   └── globals.css             Design tokens, base layer, motion
├── components/
│   ├── layout/                 Site header and footer
│   ├── sections/               One file per landing-page section
│   ├── projects/               Case-study presentation (architecture, metrics)
│   ├── ui/                     Reusable primitives (glass buttons, layout, icons)
│   ├── portrait.tsx            Portrait slot with placeholder fallback
│   └── request-trace.tsx       The request-path figure in the hero
├── content/                    ← all editable copy and data
├── lib/content.ts              Typed accessors — the only content entry point
└── types/content.ts            Content shape, used by the accessors
```

Routes stay thin: they call `src/lib/content.ts` and compose components. Nothing
imports a JSON file directly except that loader, so the content shape can change
without touching the UI.

## Editing content

All copy is in `src/content/`. Edit the JSON and the page updates; no component
changes needed.

| File | What it controls |
| --- | --- |
| `profile.json` | Name, role, intro, summary, location, availability, email, phone, social links, roles you are suited for, engineering principles, and the request trace in the hero |
| `experience.json` | The `process` steps and the roles, with bullets and focus tags |
| `projects.json` | Case studies: summary, problem, constraints, approach, architecture layers, stack, measured outcomes |
| `skills.json` | Skill groups, their summaries, and marked primary groups |

Two things to update before publishing:

1. **Replace the placeholder identity.** `profile.json` and `src/app/layout.tsx`
   (metadata) ship with a sample name, email and social URLs (`example.com`,
   `your-username`). The case studies in `projects.json` are written as realistic
   examples — replace them with your own work and your own measurements.
2. **Add your portrait.** Drop a image at `public/portrait.jpg` (or
   `portrait.png` / `portrait.jpeg` / `portrait.webp`). It is picked up
   automatically; until then a monogram placeholder is shown. A 4:5 crop at
   roughly 1200 × 1500 px works best.

Optional: add `public/resume.pdf` and set `"resumeUrl": "/resume.pdf"` in
`profile.json` to show the "Download CV" button in the Experience section.

## Design system

- Dark surface (`#0a0c0f`) with a single amber signal accent, defined as tokens
  in `src/app/globals.css`; change them there, not in components.
- Display type is Archivo, body is Geist, and Geist Mono is reserved for data
  and code-shaped text. Fonts load through `next/font` in the root layout.
- Buttons and the navigation are Liquid Glass surfaces
  (`src/components/ui/liquid-glass.tsx`) with one glass recipe shared by every
  control in `src/components/ui/glass-button.tsx`. A plain frosted fallback is
  used in Safari and when reduced transparency is requested.

## Accessibility and performance

Skip link, semantic landmarks and headings, visible focus styles, labelled
controls, `prefers-reduced-motion` support, and content that stays visible if
animation never runs. Case-study pages are prerendered; the only client
JavaScript is the glass material and the copy-email button.
