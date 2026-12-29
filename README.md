# CARDIORA

**Care, presented calmly.**

CARDIORA is a premium healthcare website frontend built by [Zain Ul Abidin](https://zain-studio-omega.vercel.app) with React and Vite. It presents services, (sample) doctors, health articles and a demo appointment request flow in a calm ivory / pine-teal / rose-copper "Calm Atrium" design — arch shapes, layered glass, gentle CSS 3D tilt cards, hero parallax and a heartbeat-line motif (motion disabled under `prefers-reduced-motion`).

> **Honest scope:** CARDIORA is a portfolio demo, not a real clinic. Doctor profiles, services and contact details are clearly labelled sample/demo content. The appointment form is a **demo request** stored only in the visitor's browser — it does not make a real booking. Articles are general information only, never medical advice, diagnosis or treatment. There are no testimonials, ratings or patient numbers anywhere.

<!-- Screenshots: add after production deploy (hero, services + search, demo appointment form + success state, article view, mobile view). -->

## Features

- **Calm premium hero** — arch shapes, parallax blobs, a tilting glass hero card, serif display type, animated heartbeat-line motif (respects `prefers-reduced-motion`)
- **Services with search + category filters** — live result counts, accessible filter chips, friendly empty state with reset
- **Doctors section** — fictional profiles explicitly labelled "Sample / demo profile"; no invented ratings or patient counts
- **Demo appointment request form** — full validation (name, email, optional phone, service, optional doctor, future date within 90 days, time slot, message length, explicit demo consent), inline plain-language errors, focus moved to the first invalid field, pending state, and an honest success screen ("This is not a real booking") with a demo reference
- **Local persistence + summary/print** — demo requests saved in `localStorage`, listed in the appointment section as expandable summaries, clearable any time; corrupt stored data is handled defensively. Each summary (success screen and saved list) can be **printed** (print stylesheet isolates the summary), **copied**, or **downloaded as .txt** — always headed with the demo / not-a-real-booking disclaimer
- **Health articles** — searchable/filterable list plus a readable article view with focus management, back navigation and a medical disclaimer on every article
- **FAQ search + accordion** — live search over questions and answers with an `aria-live` result count, clear/empty states, and accessible accordion buttons (`aria-expanded` / `aria-controls`), answering the demo-scope questions up front
- **Contact section + footer** — sample contact details labelled as such, emergency guidance, full demo disclaimer
- **Loading / empty / error states** — content loads through an async boundary (`useContent`) so all three states are real UI, with retry on error
- **Responsive + accessible** — skip link to a focusable `<main>`, labelled controls with hints wired via `aria-describedby`, linked error summary that focuses the field, `aria-live` result counts, visible `:focus-visible` states, Escape closes the mobile nav and returns focus, JS smooth-scrolling and all CSS animation respect `prefers-reduced-motion`, forced-colors support, single-column layouts on small screens
- **SEO / social / schema** — demo-labelled title/description, Open Graph + Twitter card meta with a 1200×630 `og-image.svg`, `robots.txt`, and JSON-LD (`WebSite` + `WebPage` + `FAQPage` matching the visible FAQs; deliberately **no** `MedicalClinic`/`Physician` schema — this is not a real clinic). Absolute canonical/`og:url` are added once the deployed domain is confirmed

## Stack

| Layer | Tech |
| --- | --- |
| Frontend | React 18, Vite, hand-written CSS design system (no UI framework) |
| State | React hooks (`useContent`, `useDemoRequests`), `localStorage` for demo requests |
| Tests | Node built-in test runner (`node:test`) over pure validation/search/storage logic |
| Backend | None — static frontend demo by design (see deployment notes) |

## Project structure

```
cardiora/
├── index.html                 # entry page, meta + title
├── public/
│   ├── favicon.svg            # heartbeat-mark favicon
│   ├── og-image.svg           # 1200×630 social card (demo-labelled)
│   └── robots.txt
├── src/
│   ├── main.jsx               # React root
│   ├── App.jsx                # shell: header, view switching, loading/error states
│   ├── components/            # Header, Hero, HeartbeatLine, cards, AppointmentForm,
│   │                          # FaqAccordion, StatusMessage (loading/empty/error), Footer
│   ├── sections/              # Services, Doctors, Appointment, Articles, FAQ, Contact
│   ├── views/                 # HomeView (composed sections), ArticleView (reader)
│   ├── hooks/                 # useContent (async content states), useDemoRequests (localStorage)
│   ├── lib/                   # data.js (labelled sample content), validation.js,
│   │                          # search.js, storage.js, summary.js, motion.js,
│   │                          # format.js — pure, unit-tested
│   └── styles/                # index.css — Calm Atrium design system
├── tests/                     # validation, search/FAQ, storage, summary,
│                              # SEO/schema + content-honesty tests (25)
└── docs/                      # architecture and deployment notes
```

Business rules (validation, search, storage records) live in pure `src/lib/` modules with no DOM or React imports, so they are unit-tested directly and could be reused by a future backend unchanged. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Local setup

Requirements: Node.js 20+.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev
```

Open http://localhost:5173 — search the services, open an article, and submit a demo appointment request (try submitting it empty first to see the validation, then complete it to see the honest success state).

No environment variables are required. `.env.example` documents the reserved `VITE_API_URL` for a hypothetical future backend.

## Tests and build

```bash
npm test        # node:test (25) — validation, search/FAQ, storage, summary, SEO/schema, honesty
npm run check   # syntax-check the pure lib modules
npm run build   # production build into dist/
npm run preview # serve the production build locally (http://localhost:4173)
```

## Deployment

CARDIORA builds to a fully static site, so any static host works — Vercel, Netlify or Cloudflare Pages with build command `npm run build` and output directory `dist`. No server, database or secrets are involved. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md), including what a real (non-demo) version would additionally require.

## Author

Built by **Zain Ul Abidin** — Full-Stack / MERN Stack Developer.
Portfolio: https://zain-studio-omega.vercel.app

## Screenshots

Desktop and mobile screenshots and a demo video are showcased with this project on the portfolio: https://zain-studio-omega.vercel.app/projects

