# CARDIORA deployment

CARDIORA is a fully static frontend. The production build is plain HTML/CSS/JS with no server, database, API keys or environment variables.

## Build

Requirements: Node.js 20+.

```bash
npm install
npm test        # validation / search / storage tests
npm run build   # outputs dist/
npm run preview # optional: serve dist/ locally on http://localhost:4173
```

## Static hosting (any of these)

| Host | Build command | Output directory |
| --- | --- | --- |
| Vercel | `npm run build` | `dist` |
| Netlify | `npm run build` | `dist` |
| Cloudflare Pages | `npm run build` | `dist` |

Notes:

- The app uses in-page anchors and client-side view state (no router), so no SPA rewrite rules are required; a catch-all rewrite to `index.html` is harmless if the host adds one by default.
- No environment variables are needed. `.env.example` only reserves `VITE_API_URL` for a hypothetical future backend.
- Demo appointment requests are stored in each visitor's `localStorage`; deploying updates does not affect them, and no visitor data ever reaches the host.

## Before any real (non-demo) launch

This build must not be presented as a working clinic. A real version would additionally require, at minimum:

1. A secure backend for booking (authentication, authorisation, audit logs) replacing the `localStorage` demo flow, with the same validation rules enforced server-side — `src/lib/validation.js` is written to be reusable there.
2. Verified clinician profiles and service listings, replacing every sample/demo label with real, consented information.
3. Privacy-compliant handling of health-related data (lawful basis, retention, encryption, data-subject rights) and a published privacy notice.
4. Clinical governance for article content, plus legal review of disclaimers and emergency guidance for the operating region.
5. Accessibility audit (WCAG) and performance checks on the production build.

Until those exist, keep the demo labelling exactly as shipped.
