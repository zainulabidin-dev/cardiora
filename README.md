# CARDIORA

**Care, presented calmly.**

CARDIORA is a premium healthcare website frontend built by [Zain Ul Abidin](https://zain-studio-omega.vercel.app) with React and Vite. It presents services, (sample) doctors, health articles and a demo appointment request flow in a calm cream / sage / terracotta organic design with a heartbeat-line motif.

> **Honest scope:** CARDIORA is a portfolio demo, not a real clinic. Doctor profiles, services and contact details are clearly labelled sample/demo content. The appointment form is a **demo request** stored only in the visitor's browser — it does not make a real booking. Articles are general information only, never medical advice, diagnosis or treatment. There are no testimonials, ratings or patient numbers anywhere.

## Screenshots

![Desktop](docs/screenshots/desktop-main.png)

![Feature view](docs/screenshots/desktop-feature.png)

![Mobile](docs/screenshots/mobile-main.png)



## Features

- **Calm premium hero** — organic blob shapes, serif display type, animated heartbeat-line motif (respects `prefers-reduced-motion`)
- **Services with search + category filters** — live result counts, accessible filter chips, friendly empty state with reset
- **Doctors section** — fictional profiles explicitly labelled "Sample / demo profile"; no invented ratings or patient counts
- **Demo appointment request form** — full validation (name, email, optional phone, service, optional doctor, future date within 90 days, time slot, message length, explicit demo consent), inline plain-language errors, focus moved to the first invalid field, pending state, and an honest success screen ("This is not a real booking") with a demo reference
- **Local persistence** — demo requests saved in `localStorage`, listed in the appointment section, clearable any time; corrupt stored data is handled defensively
- **Health articles** — searchable/filterable list plus a readable article view with focus management, back navigation and a medical disclaimer on every article
- **FAQ accordion** — accessible buttons with `aria-expanded` / `aria-controls`, answering the demo-scope questions up front
- **Contact section + footer** — sample contact details labelled as such, emergency guidance, full demo disclaimer
- **Loading / empty / error states** — content loads through an async boundary (`useContent`) so all three states are real UI, with retry on error
- **Responsive + accessible** — skip link, labelled controls, `aria-live` result counts, visible focus states, mobile navigation, single-column layouts on small screens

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
│   └── favicon.svg            # heartbeat-mark favicon
├── src/
│   ├── main.jsx               # React root
│   ├── App.jsx                # shell: header, view switching, loading/error states
│   ├── components/            # Header, Hero, HeartbeatLine, cards, AppointmentForm,
│   │                          # FaqAccordion, StatusMessage (loading/empty/error), Footer
│   ├── sections/              # Services, Doctors, Appointment, Articles, FAQ, Contact
│   ├── views/                 # HomeView (composed sections), ArticleView (reader)
│   ├── hooks/                 # useContent (async content states), useDemoRequests (localStorage)
│   ├── lib/                   # data.js (labelled sample content), validation.js,
│   │                          # search.js, storage.js, format.js — pure, unit-tested
│   └── styles/                # index.css — cream/sage/terracotta design system
├── tests/                     # validation, search, storage + content-honesty tests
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
npm test        # node:test — form validation, search/filter, storage, content honesty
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

