# Mohammed Takaleh, portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Tailwind CSS.
All copy lives in JSON, and every page is prerendered.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build, also type-checks
npm start
```

## Editing content

Edit the files in `src/content/`. No component changes are needed.

| File | What it controls |
| --- | --- |
| `profile.json` | Name, intro, availability, contact details, links, working principles |
| `projects.json` | The projects: summary, role, figures, screenshots, decisions, stack, GitHub link |
| `system-design.json` | Design problems, how they were solved, and the project behind each |
| `experience.json` | Roles and what was done in each |
| `skills.json` | Skill groups |
| `education.json` | Degrees |

- **CV:** replace `public/Mohammed-Takaleh-CV.pdf`. The path is set in `resumeUrl` in `profile.json`; leave it empty to hide the button.
- **Project screenshots:** put them in `public/work/` and set `cover` in `projects.json`. A project without a `cover` shows its `flow` diagram.
- **Portrait:** replace `public/portrait.jpg`.
- **Link preview image:** replace `src/app/opengraph-image.jpg` (1200 × 630).

When hosting anywhere other than Vercel, set `SITE_URL` (for example
`https://example.com`) at build time so link previews use the right address.

## Structure

```
src/
├── app/           Home page, /work/[slug] case studies, 404, styles
├── components/    layout, sections (home page), projects, ui
├── content/       All editable copy
├── lib/content.ts Typed access to the content
└── types/         Content shapes
```

Colours are defined once, in `src/app/globals.css`. The orange comes from the
portrait backdrop and is used for fills; text uses the darker `--accent-ink`.


Added CV