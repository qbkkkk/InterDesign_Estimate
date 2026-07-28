# InterDesign Estimate

Local UI-only web application for InterDesign's renovation estimate workflow.
Built with React, Vite, TypeScript, Tailwind CSS v4, Framer Motion and lucide-react.

This is a **UI-only** build (no backend, no business logic) — all data is local
mock/seed state, per the brief. Suppliers and material/furniture field
structures are seeded from InterDesign's own reference files.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Structure

- `src/pages` — one file per sidebar route (Dashboard, Projects, Estimates, Price Lists, Suppliers, Manufacturers, Reference Data, Settings)
- `src/pages/ProjectDetail.tsx` + `src/components/project-tabs` — the 8 project tabs (Overview, Album, Materials, Furniture, Estimate, Purchasing, Validation, Reports)
- `src/components/ui` — shared primitives (Button, Card, Modal, Tabs, Toast, etc.)
- `src/data/mockData.ts` — seed data
- `src/types` — shared TypeScript types

## Notes

- Dark mode only, per the design brief (#0B1220 background / #111827 cards / #22C55E accent).
- No backend is wired up — this only builds the complete UI, as specified.
